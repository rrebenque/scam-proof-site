import React from 'react';
import {AbsoluteFill} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import * as THREE from 'three';
import {useThree} from '@react-three/fiber';
import {Lights} from '../engine/Stage';
import {useUiFonts} from '../props/fonts';
import {Actor} from '../characters/Actor';
import {Money3D, Phone3D} from '../props/Props';
const Cam = () => { const {camera} = useThree(); React.useLayoutEffect(() => { camera.lookAt(0, 2.85, 0); camera.updateProjectionMatrix(); }); return null; };
export const Cut: React.FC<any> = ({who}) => {
  const ok = useUiFonts(); if (!ok) return null; const a = who[0];
  const h = a.hr === 'money' ? <group rotation={[1.45, 0, 0]}><group position={[0, 0.1, 0.2]}>{[0, 1, 2].map((i) => <Money3D key={i} scale={0.9} rotation={[0.2, 0, (i - 1) * 0.35]} position={[0, 0.25, i * 0.04]} />)}</group></group> : a.pose === 'phone' ? <Phone3D screen="lock" scale={0.42} rotation={[-0.1, Math.PI + 0.3, 0]} position={[0, 0.1, 0.1]} /> : undefined;
  return <AbsoluteFill><ThreeCanvas width={700} height={1000} gl={{antialias: true, alpha: true, preserveDrawingBuffer: true}} camera={{fov: 26, position: [0, 3.4, 15]}} style={{background: 'transparent'}}><Cam /><Lights /><Actor id={a.id} facing={a.f} pose={a.pose} expression={a.expr} action={a.action} look={a.look} t={a.t ?? 0.35} seed={3} holding={h} /></ThreeCanvas></AbsoluteFill>;
};
