import {createEmptyProject,validateProject,type Preset,type PresetId,type SceneId,type SceneProject} from "./model.js";
export interface ProjectStorage {load():Promise<unknown|null>;save(project:SceneProject):Promise<void>;}
export class SceneManager {
 #project:SceneProject;
 constructor(initial:SceneProject=createEmptyProject()){if(!validateProject(initial))throw new Error("Invalid scene project");this.#project=structuredClone(initial);}
 snapshot():SceneProject{return structuredClone(this.#project);}
 get activeScene():SceneId{return this.#project.activeScene;}
 switchScene():SceneId{this.#project.activeScene=this.activeScene==="scene-1"?"scene-2":"scene-1";this.#touch();return this.activeScene;}
 selectScene(id:SceneId):void{this.#project.activeScene=id;this.#touch();}
 getPreset(id:PresetId):Preset{return structuredClone(this.#project.scenes[this.activeScene].presets[id]);}
 updatePreset(id:PresetId,update:Partial<Omit<Preset,"id">>):void{
  const current=this.#project.scenes[this.activeScene].presets[id];
  this.#project.scenes[this.activeScene].presets[id]={...current,...update,id,data:update.data?structuredClone(update.data):current.data};this.#touch();
 }
 async persist(storage:ProjectStorage):Promise<void>{await storage.save(this.snapshot());}
 exportJson():string{return JSON.stringify(this.#project,null,2);}
 importJson(json:string):void{const v:unknown=JSON.parse(json);if(!validateProject(v))throw new Error("Unsupported or invalid project file");this.#project=structuredClone(v);}
 static async restore(storage:ProjectStorage):Promise<SceneManager>{const v=await storage.load();if(v===null)return new SceneManager();if(!validateProject(v))throw new Error("Saved project is invalid");return new SceneManager(v);}
 #touch():void{this.#project.updatedAt=new Date().toISOString();}
}
