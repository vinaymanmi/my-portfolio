import {Canvas,useFrame,useThree} from '@react-three/fiber'
import {Float,RoundedBox,Sparkles} from '@react-three/drei'
import {useEffect,useMemo,useRef,useState} from 'react'
import * as THREE from 'three'

function useCanvas(w,h,draw){
  const t=useMemo(()=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),0)
    const x=new THREE.CanvasTexture(c);x.colorSpace=THREE.SRGBColorSpace;return x},[])
  useEffect(()=>()=>t.dispose(),[t]); return t
}
function dashboard(g,s){
  g.fillStyle='#04101f';g.fillRect(0,0,512,320)
  g.fillStyle='#00E5FF';g.font='bold 22px monospace';g.fillText('vinay@workspace',20,34)
  for(let i=0;i<12;i++){const h=40+70*Math.abs(Math.sin(s*1.4+i*.6));g.fillStyle=i%3?'#008CFF':'#00E5FF';g.fillRect(270+i*19,280-h,12,h)}
  ;['const stack = "MERN"','build(idea)','  .test()','  .improve()','// keep learning'].forEach((l,i)=>{g.fillStyle=i===4?'#9BAFC4':'#F5F8FF';g.font='18px monospace';g.fillText(l,20,90+i*36)})
  g.strokeStyle='#00E5FF';g.beginPath();for(let x=270;x<500;x+=5)g.lineTo(x,90+22*Math.sin(x*.04+s*2));g.stroke()
}
function Laptop({still}){
  const ref=useRef(),keys=useRef(),last=useRef(0)
  const screen=useCanvas(512,320,dashboard)
  useEffect(()=>{const m=new THREE.Object3D();let i=0
    for(let r=0;r<5;r++)for(let c=0;c<13;c++){m.position.set((c-6)*.23,.12,-.7+r*.23);m.updateMatrix();keys.current.setMatrixAt(i++,m.matrix)}
    keys.current.instanceMatrix.needsUpdate=true},[])
  useFrame(({clock,pointer},d)=>{if(still)return;const t=clock.elapsedTime
    ref.current.rotation.y=THREE.MathUtils.damp(ref.current.rotation.y,-.35+pointer.x*.35+Math.sin(t*.5)*.08,3,d)
    ref.current.rotation.x=THREE.MathUtils.damp(ref.current.rotation.x,.18-pointer.y*.12,3,d)
    if(t-last.current>.1){last.current=t;dashboard(screen.image.getContext('2d'),t);screen.needsUpdate=true}})
  const metal=<meshStandardMaterial color="#596b85" metalness={.85} roughness={.3}/>
  return <group ref={ref} rotation={[.18,-.35,0]} position={[0,-.5,0]}>
    <RoundedBox args={[3.4,.14,2.2]} radius={.06}>{metal}</RoundedBox>
    <instancedMesh ref={keys} args={[null,null,65]}><boxGeometry args={[.19,.05,.18]}/><meshStandardMaterial color="#0b1626" emissive="#008CFF" emissiveIntensity={.25}/></instancedMesh>
    <mesh position={[0,.08,.72]}><boxGeometry args={[1,.01,.5]}/><meshStandardMaterial color="#33445c" metalness={.7}/></mesh>
    <group position={[0,.08,-1.08]} rotation={[-.18,0,0]}>
      <RoundedBox args={[3.4,2.2,.1]} radius={.04} position={[0,1.1,0]}>{metal}</RoundedBox>
      <mesh position={[0,1.1,.056]}><planeGeometry args={[3.2,2]}/><meshBasicMaterial map={screen} toneMapped={false}/></mesh>
    </group>
    <pointLight position={[0,1,.2]} color="#00E5FF" intensity={3}/>
  </group>
}
function Chip({label,position}){
  const t=useCanvas(256,96,g=>{g.fillStyle='rgba(7,17,31,.85)';g.fillRect(0,0,256,96);g.strokeStyle='#00E5FF';g.lineWidth=5;g.strokeRect(3,3,250,90);g.fillStyle='#F5F8FF';g.font='bold 34px sans-serif';g.textAlign='center';g.fillText(label,128,60)})
  return <Float speed={2} floatIntensity={1.2}><mesh position={position}><planeGeometry args={[.8,.3]}/><meshBasicMaterial map={t} transparent/></mesh></Float>
}
function City(){
  const ref=useRef()
  useEffect(()=>{const m=new THREE.Object3D();for(let i=0;i<50;i++){const h=1+((i*37)%11)/3;m.position.set((i-25)*.55,-3+h/2,-7-(i%4));m.scale.set(.4,h,.4);m.updateMatrix();ref.current.setMatrixAt(i,m.matrix)}ref.current.instanceMatrix.needsUpdate=true},[])
  return <><instancedMesh ref={ref} args={[null,null,50]}><boxGeometry/><meshStandardMaterial color="#0a1c33" emissive="#008CFF" emissiveIntensity={.18}/></instancedMesh><gridHelper args={[30,40,'#008CFF','#0b2442']} position={[0,-2.4,0]}/></>
}
function Rig({still,small}){
  const {camera,size}=useThree()
  useFrame(({pointer},d)=>{const z=size.width<500?7.6:6.2;camera.position.z=THREE.MathUtils.damp(camera.position.z,z,3,d)
    if(!still&&!small){camera.position.x=THREE.MathUtils.damp(camera.position.x,pointer.x*.4,2,d);camera.lookAt(0,0,0)}})
  return null
}
export default function Scene(){
  const box=useRef(),[on,setOn]=useState(true)
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches, small=innerWidth<768
  useEffect(()=>{const o=new IntersectionObserver(([e])=>setOn(e.isIntersecting));o.observe(box.current);return()=>o.disconnect()},[])
  return <div ref={box} className="h-full w-full" role="img" aria-label="Interactive 3D laptop in a neon city">
    <Canvas camera={{position:[0,.8,6.2],fov:42}} dpr={[1,small?1.25:1.75]} frameloop={on?'always':'never'} style={{touchAction:'pan-y'}}>
      <ambientLight intensity={.7}/><directionalLight position={[3,5,4]} intensity={2}/><pointLight position={[-4,1,2]} color="#008CFF" intensity={25}/>
      <fog attach="fog" args={['#030609',7,16]}/>
      <Float speed={still?0:1.6} rotationIntensity={.15}><Laptop still={still}/></Float>
      <Chip label="React" position={[-1.9,1.5,0]}/><Chip label="Node.js" position={[.3,2,-.5]}/><Chip label="MongoDB" position={[1.8,-1.3,.5]}/>
      {[[-2.3,-.9,-1],[2.4,.5,-1.5]].map((p,i)=><Float key={i} speed={3} rotationIntensity={2}><mesh position={p}><icosahedronGeometry args={[.28,0]}/><meshBasicMaterial color="#00E5FF" wireframe/></mesh></Float>)}
      <Sparkles count={small?35:120} scale={[9,5,4]} size={2} speed={still?0:.4} color="#00E5FF"/>
      <City/><Rig still={still} small={small}/>
    </Canvas></div>
}
