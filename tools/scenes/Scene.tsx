import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Stage} from '../engine/Stage';
import {FX} from '../engine/fx';
import {LivingRoom} from '../sets/LivingRoom';
import {Lair} from '../sets/Lair';
import {Street} from '../sets/Street';
import {Station} from '../sets/Station';
import {Airport} from '../sets/Airport';
import {Actor} from '../characters/Actor';
import {Phone3D, GiftFan, GiftCard3D, Money3D, Card3D, Mic3D} from '../props/Props';
import {LaptopBig} from '../props/Laptop';
import {Pump3D} from '../props/Pump';
import {Meter3D} from '../props/Meter';
import SCREENS from './screens.json';

const SETS: any = {living: LivingRoom, lair: Lair, street: Street, station: Station, airport: Airport};
const scr = (k: string) => { const [slug, n] = k.split(':'); const [screen, params] = (SCREENS as any)[slug][n]; return {screen, params}; };
const held = (k: string) => <Phone3D {...scr(k)} scale={0.42} rotation={[-0.1, Math.PI + 0.3, 0]} position={[0, 0.1, 0.1]} />;
const inHand = (h: string | undefined, k?: string) => h === 'phone' ? held(k!) : h === 'gift' ? <GiftFan scale={0.55} rotation={[0.2, 0, 0]} position={[0, 0, 0.2]} /> : h === 'money' ? <group position={[0, 0.1, 0.2]}>{[0, 1, 2].map((i) => <Money3D key={i} scale={0.9} rotation={[0.2, 0, (i - 1) * 0.35]} position={[0, 0.25, i * 0.04]} />)}</group> : h === 'card' ? <Card3D scale={0.55} position={[0, 0.25, 0.2]} rotation={[-0.1, 0, 0.1]} /> : undefined;

export type Who = {id: string; x?: number; z?: number; y?: number; f?: number; pose?: any; expr?: any; action?: any; hr?: string; hl?: string; look?: [number, number]; t?: number; s?: number};
export type SceneProps = {set: string; who: Who[]; phone?: string; phone2?: string; prop?: string; px?: number; py?: number; ps?: number; cam?: {pos: [number, number, number]; target: [number, number, number]; fov: number}; tag?: boolean; w?: number; flip?: boolean};
export const Scene: React.FC<SceneProps> = ({set, who, phone, phone2, prop, px = 2.05, py = 3.62, ps = 2.75, cam, tag = true, flip = false}) => {
  const m = flip ? -1 : 1;
  const S = SETS[set];
  const c = cam ?? {pos: [0, 3.9, 11.2] as any, target: [0, 3.55, 0] as any, fov: 30};
  const dark = set === 'lair';
  return (
    <AbsoluteFill>
      <Stage cam={c} lighting={dark ? 'lair' : 'interior'} bg={dark ? '#2A2E3D' : '#F9F4EA'}>
        <S />
        {dark ? <directionalLight position={[2, 5, 9]} intensity={1.5} color="#FFE9D0" /> : <ambientLight intensity={0.35} color="#FFF3E0" />}
        {who.map((a, i) => <Actor key={i} id={a.id} position={[a.x ?? -2, a.y ?? 0, a.z ?? 0]} facing={a.f ?? 0.25} pose={a.pose} expression={a.expr} action={a.action} holding={a.pose === 'hold' ? <group rotation={[1.45, 0, 0]}>{inHand(a.hr, phone)}</group> : inHand(a.hr, phone)} holdingLeft={inHand(a.hl, phone)} look={a.look ?? [0.5, 0]} t={a.t ?? 0.35} seed={3} scale={a.s} />)}
        {phone && !phone2 && prop !== 'none' ? <Phone3D {...scr(phone)} position={[m * (who.length > 1 ? px - 0.5 : px), py, 1.2]} rotation={[0, -0.2 * m, 0.03 * m]} scale={ps} /> : null}
        {phone2 ? <><Phone3D {...scr(phone!)} position={[1.15, 3.5, 1.2]} rotation={[0, 0.12, 0.08]} scale={2.25} /><Phone3D {...scr(phone2)} position={[3.15, 3.75, 0.7]} rotation={[0, -0.25, -0.06]} scale={2.25} /></> : null}
        {prop === 'popup' ? <LaptopBig screen="popup" params={{call: 1, phone: 1, alert: 1} as any} position={[2.1 * m, 3.75, 0.6]} rotation={[0, -0.18 * m, 0]} scale={1.65} /> : null}
        {prop === 'meter' ? <Meter3D position={[-3.9, 0, -0.6]} rotation={[0, 0.3, 0]} scale={1.15} /> : null}
        {prop === 'pump' ? <Pump3D params={{skimmer: 1, circle: 1}} position={[2.1, 0.2, 0.6]} rotation={[0, -0.2, 0]} scale={1.28} /> : null}
        {prop === 'mic' ? <Mic3D position={[-0.35 * m, 1.7, 1.4]} scale={0.9} /> : null}
        {prop === 'cards' ? <group position={[flip ? -4.2 : 0, 0, 0]}><GiftCard3D position={[2.9, 5.05, 0.4]} rotation={[0, -0.2, 0.14]} scale={1.7} color="#7FB8E8" /><GiftCard3D position={[1.35, 3.95, 0.9]} rotation={[0, -0.15, -0.1]} scale={1.7} color="#F5C74D" /><GiftCard3D position={[2.75, 2.75, 1.4]} rotation={[0, -0.2, 0.06]} scale={1.7} /></group> : null}
        {prop === 'bigcard' ? <Card3D position={[1.6, 2.9, 2]} rotation={[0, -0.1, -0.12]} scale={1.5} /> : null}
        <FX dof={false} />
      </Stage>
      {tag ? <div style={{position: 'absolute', [flip ? 'left' : 'right']: '2.2%', bottom: '3.4%', background: '#B81D27', color: '#fff', font: '700 24px Poppins, sans-serif', letterSpacing: 1.5, padding: '7px 16px', borderRadius: 8}}>SCAM EXAMPLE</div> : null}
    </AbsoluteFill>
  );
};
