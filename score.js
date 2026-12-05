/* Original instrumental score. No samples, external tracks or network playback. */
(function(){
  'use strict';
  var impulses=new WeakMap(),waves=new WeakMap();
  function frequency(midi){return 440*Math.pow(2,(midi-69)/12)}
  function mood(key){
    if(/^(hook|queue|morning|flood)$/.test(key))return 'tension';
    if(/^(swap|clear|results|reaction|reply)$/.test(key))return 'reveal';
    if(/^(ask|rewind|bench|bcaYears|bca|mcaAdmission|mca|mcaSemesters)$/.test(key))return 'memory';
    if(/^(internJoin|intern|mcaSkills|partJoin|copy|toolBuild|mailDemo|meeting|demo|full|processLearning|toolsBuilt|workCounter|mentor|aiSkills)$/.test(key))return 'build';
    if(/^(mcaGraduation|meetingApproval|recognition|promotionCalendar|promotion)$/.test(key))return 'recognition';
    if(key==='end')return 'finale';
    return 'present';
  }
  function compose(scenes,starts,total){
    var events=[],beat=60/84,bar=beat*4,chords=[[50,53,57,60],[46,50,53,57],[48,53,57,60],[48,52,55,62]];
    function at(t){var i=starts.length-1;while(i>0&&starts[i]>t)i--;return scenes[i].key}
    function note(t,d,p,v,voice,pan){if(t>=total||t<0)return;events.push({at:t,duration:Math.min(d,total-t+.3),pitch:p,gain:v,voice:voice,pan:pan||0})}
    for(var b=0;b*bar<total;b++){
      var time=b*bar,key=at(time),feel=mood(key),chord=chords[b%4],quiet=feel==='memory'||feel==='present',last=feel==='finale';
      if(last)chord=[53,57,60,67];
      chord.forEach(function(p,i){note(time,bar+1,p,(feel==='tension'?.010:.014)*(i===0?.8:1),'strings',[-.35,.28,-.2,.35][i])});
      note(time,bar*.85,chord[0]-12,quiet?.032:.042,'bass',0);
      if(feel==='tension'){
        [0,1,2,3].forEach(function(n){note(time+n*beat,beat*.65,chord[0],.025,'pluck',n%2?.18:-.18)});
        note(time,beat*.45,35,.038,'kick');note(time+2*beat,beat*.45,35,.028,'kick');
      }else{
        var pattern=quiet?[0,1.5,2.5]:[0,.75,1.5,2,2.75,3.5],order=[1,2,3,2,1,3];
        pattern.forEach(function(n,i){note(time+n*beat,quiet?1.45:.9,chord[order[(i+b)%order.length]]+12,quiet?.047:.038,'felt',i%2?.17:-.2)});
        if(!quiet&&!last){
          [0,2].forEach(function(n){note(time+n*beat,.32,36,.038,'kick')});
          [1,3].forEach(function(n){note(time+n*beat,.14,60,.012,'brush',n===1?-.3:.3)});
          [0.5,1.5,2.5,3.5].forEach(function(n,i){note(time+n*beat,.4,chord[(i+b)%4]+12,.014,'pluck',i%2?.45:-.45)});
        }
        if(feel==='reveal'||feel==='recognition'||last){
          [0,1,2.5,3].forEach(function(n,i){note(time+n*beat,1.2,chord[[2,3,2,1][(i+b)%4]]+12,last?.042:.035,'felt',.05)});
        }
      }
    }
    events.sort(function(a,b){return a.at-b.at});
    return {events:events,total:total,moods:scenes.map(function(s){return {scene:s.key,mood:mood(s.key)}})};
  }
  function impulse(c){
    if(impulses.has(c))return impulses.get(c);
    var n=Math.round(c.sampleRate*1.8),buffer=c.createBuffer(2,n,c.sampleRate),seed=173;
    for(var channel=0;channel<2;channel++){
      var out=buffer.getChannelData(channel),smooth=0;
      for(var i=0;i<n;i++){seed=(seed*16807)%2147483647;smooth=smooth*.7+(seed/1073741823.5-1)*.3;out[i]=smooth*Math.pow(1-i/n,2.8)*.6}
    }
    impulses.set(c,buffer);return buffer;
  }
  function pianoWave(c){
    if(waves.has(c))return waves.get(c);
    var wave=c.createPeriodicWave(new Float32Array(9),new Float32Array([0,1,.28,.12,.05,.024,.012,.006,.003]));waves.set(c,wave);return wave;
  }
  function createRack(c,destination){
    var input=c.createGain(),dry=c.createGain(),wet=c.createGain(),reverb=c.createConvolver(),filter=c.createBiquadFilter(),brushFilter=c.createBiquadFilter();
    input.gain.value=1.25;dry.gain.value=.88;wet.gain.value=.22;filter.type='lowpass';filter.frequency.value=4800;filter.Q.value=.4;reverb.buffer=impulse(c);
    input.connect(filter);filter.connect(dry);dry.connect(destination);filter.connect(reverb);reverb.connect(wet);wet.connect(destination);brushFilter.type='highpass';brushFilter.frequency.value=2800;brushFilter.connect(input);
    function play(e,when,offset){
      offset=offset||0;var duration=Math.max(.04,e.duration-offset),end=when+duration,f=frequency(e.pitch),gain=c.createGain(),panner=c.createStereoPanner(),osc=[];
      panner.pan.value=e.pan;
      var amplitude=e.gain*(offset?Math.exp(-offset*.4):1),attack=e.voice==='strings'?.45:e.voice==='felt'?.012:e.voice==='bass'?.025:.004;
      gain.gain.setValueAtTime(0,when);gain.gain.linearRampToValueAtTime(amplitude,when+Math.min(attack,duration*.3));
      if(e.voice==='strings'){gain.gain.setValueAtTime(amplitude*.82,Math.max(when+attack,end-.7));gain.gain.linearRampToValueAtTime(0,end)}
      else gain.gain.exponentialRampToValueAtTime(.00001,end);
      gain.connect(panner);panner.connect(e.voice==='brush'?brushFilter:input);
      function cleanup(){gain.disconnect();panner.disconnect();osc.forEach(function(o){o.disconnect()})}
      function oscillator(type,detune,level){
        var o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.value=f;o.detune.value=detune||0;g.gain.value=level||1;
        if(e.voice==='felt')o.setPeriodicWave(pianoWave(c));
        o.connect(g);g.connect(gain);o.start(when);o.stop(end+.01);osc.push(o);o.onended=cleanup;return o;
      }
      if(e.voice==='strings'){oscillator('triangle',-5,.48);oscillator('triangle',5,.48)}
      else if(e.voice==='kick'){var kick=oscillator('sine',0,1);kick.frequency.setValueAtTime(95,when);kick.frequency.exponentialRampToValueAtTime(38,when+.16)}
      else if(e.voice==='brush'){
        var noise=c.createBuffer(1,Math.round(c.sampleRate*duration),c.sampleRate),samples=noise.getChannelData(0),seed=31;
        for(var i=0;i<samples.length;i++){seed=(seed*16807)%2147483647;samples[i]=seed/1073741823.5-1}
        var source=c.createBufferSource();source.buffer=noise;source.connect(gain);source.start(when);source.stop(end);source.onended=function(){source.disconnect();cleanup()};
      }else oscillator(e.voice==='bass'?'sine':'triangle',0,1);
    }
    return {play:play,input:input};
  }
  window.CinematicScore={compose:compose,createRack:createRack};
})();
