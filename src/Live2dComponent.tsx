import React, { useEffect } from "react";
import { LAppDelegate } from "./live2d_src/lappdelegate";
import { error } from "console";


const canvasStyle: React.CSSProperties = {
  width: '100%',
  height: '100%',
  position: 'absolute',
  top: 0,
  left: 0,
};

function Live2dComponet() {
    const delegate = LAppDelegate.getInstance();

    useEffect(() => {
        console.log('Live2D Component Mounted: Initializing App...');
        try {
            delegate.initialize()
        
        } catch (err) {
            console.log(`LApp init failed${err}`)
            throw(err);
        }

        LAppDelegate.getInstance().run()
        // return () => {
        //     LAppDelegate.releaseInstance();
        // }
    }, [])
    return (
    <div>
        <button className='btn' onClick={() =>delegate.nextScene()} >Change Model</button>
        <button className='btn' onClick={() =>delegate.play_motion()} >play_motion</button>

    </div>
)
}

export default Live2dComponet;
