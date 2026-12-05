export type Footswitch="A"|"B"|"C";
export type Gesture={type:"switch-scene"}|{type:"begin-edit"}|{type:"confirm-save"}|{type:"select-preset";preset:Footswitch};
export interface GestureConfig{sceneHoldMs:number;editChord:readonly ["B","C"];}
export const DEFAULT_GESTURE_CONFIG:GestureConfig={sceneHoldMs:3500,editChord:["B","C"]};
/** Interpreta eventos abstratos; não lê MIDI nem comprova comportamento no pedal físico. */
export class FootswitchGestureInterpreter{
 #pressed=new Map<Footswitch,number>();#editChordEmitted=false;
 constructor(private readonly config:GestureConfig=DEFAULT_GESTURE_CONFIG){if(!Number.isFinite(config.sceneHoldMs)||config.sceneHoldMs<500)throw new Error("sceneHoldMs must be >= 500");}
 press(button:Footswitch,atMs:number):Gesture[]{if(!Number.isFinite(atMs))throw new Error("Invalid timestamp");if(this.#pressed.has(button))return[];this.#pressed.set(button,atMs);const[b,c]=this.config.editChord;if(this.#pressed.has(b)&&this.#pressed.has(c)&&!this.#editChordEmitted){this.#editChordEmitted=true;return[{type:"begin-edit"}];}return[];}
 release(button:Footswitch,atMs:number):Gesture[]{const start=this.#pressed.get(button);if(start===undefined)return[];this.#pressed.delete(button);const duration=Math.max(0,atMs-start);if(button==="C"&&duration>=this.config.sceneHoldMs){this.#editChordEmitted=false;return[{type:"switch-scene"}];}if(button==="A"){this.#editChordEmitted=false;return[{type:"confirm-save"}];}if(button==="B"||button==="C"){if(this.#pressed.size===0)this.#editChordEmitted=false;return[{type:"select-preset",preset:button}];}return[];}
 reset():void{this.#pressed.clear();this.#editChordEmitted=false;}
}
