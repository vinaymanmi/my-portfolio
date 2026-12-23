import {Component,lazy,Suspense} from 'react'
const Scene=lazy(()=>import('../scenes/Scene'))
const Fallback=({t})=><p className="grid h-full place-items-center text-center text-[#9BAFC4]">{t}</p>
const webgl=()=>{try{return !!document.createElement('canvas').getContext('webgl2')}catch{return false}}
export default class SafeScene extends Component{
  state={failed:!webgl()}
  static getDerivedStateFromError(){return{failed:true}}
  render(){return this.state.failed?<Fallback t="The 3D view is unavailable on this device. Everything else works as usual."/>:
    <Suspense fallback={<Fallback t="Loading 3D scene…"/>}><Scene/></Suspense>}
}
