export const SCENE_IDS = ["scene-1", "scene-2"] as const;
export const PRESET_IDS = ["A", "B", "C"] as const;
export type SceneId = (typeof SCENE_IDS)[number];
export type PresetId = (typeof PRESET_IDS)[number];
export interface Preset { id: PresetId; name: string; data: Record<string, unknown>; }
export interface Scene { id: SceneId; name: string; presets: Record<PresetId, Preset>; }
export interface SceneProject { schemaVersion: 1; activeScene: SceneId; scenes: Record<SceneId, Scene>; updatedAt: string; }
const blank = (id: PresetId): Preset => ({id,name:`${id} (vazio)`,data:{}});
export function createEmptyProject(): SceneProject {
 const scene=(id:SceneId,name:string):Scene=>({id,name,presets:{A:blank("A"),B:blank("B"),C:blank("C")}});
 return {schemaVersion:1,activeScene:"scene-1",scenes:{"scene-1":scene("scene-1","Cena 1"),"scene-2":scene("scene-2","Cena 2")},updatedAt:new Date().toISOString()};
}
export function validateProject(v:unknown):v is SceneProject {
 if(!v||typeof v!=="object") return false;
 const p=v as Partial<SceneProject>;
 if(p.schemaVersion!==1||!["scene-1","scene-2"].includes(p.activeScene??"")||!p.scenes||typeof p.scenes!=="object") return false;
 for(const sid of SCENE_IDS){const s=p.scenes[sid];if(!s||s.id!==sid||!s.presets)return false;
  for(const pid of PRESET_IDS){const x=s.presets[pid];if(!x||x.id!==pid||typeof x.name!=="string"||!x.data||typeof x.data!=="object"||Array.isArray(x.data))return false;}}
 return typeof p.updatedAt==="string";
}
