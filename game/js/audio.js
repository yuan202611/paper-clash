const AudioFX = {
 context:null,enabled:true,
 unlock(){if(!this.context){try{this.context=new (window.AudioContext||window.webkitAudioContext)();}catch(e){this.enabled=false;}}if(this.context?.state==='suspended')this.context.resume();},
 play(type){if(!this.enabled||!this.context)return;const t=this.context.currentTime,o=this.context.createOscillator(),g=this.context.createGain();const notes={light:360,heavy:150,special:560,hit:95,block:760,jump:280,round:220};o.type=type==='hit'?'sawtooth':'triangle';o.frequency.setValueAtTime(notes[type]||180,t);o.frequency.exponentialRampToValueAtTime(type==='special'?90:45,t+.16);g.gain.setValueAtTime(type==='hit'?.12:.065,t);g.gain.exponentialRampToValueAtTime(.001,t+.22);o.connect(g);g.connect(this.context.destination);o.start(t);o.stop(t+.23);}
};
