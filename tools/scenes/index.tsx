import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {Scene} from './Scene';
import {Cut} from './Cut';
registerRoot(() => <>
<Composition id="scene" component={Scene as any} defaultProps={{set: 'living', who: []}} durationInFrames={30} fps={30} width={1200} height={675} />
<Composition id="square" component={Scene as any} defaultProps={{set: 'living', who: []}} durationInFrames={30} fps={30} width={1000} height={1000} />
<Composition id="cut" component={Cut as any} defaultProps={{who: [{id: 'june', f: 0}]}} durationInFrames={30} fps={30} width={700} height={1000} />
</>);
