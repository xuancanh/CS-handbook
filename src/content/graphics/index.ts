import type { Subject } from '@/types/content';
import { gfxModule01ColorRadiometry } from './01-light-color-science-tonemapping-radiometry';
import { gfxModule02TransformsQuat } from './02-transforms-projections-reverse-z-quaternions';
import { gfxModule03RasterizationAa } from './03-rasterization-clipping-zbuffer-antialiasing';
import { gfxModule04GeometrySubdiv } from './04-curves-subdivision-sdf-geometry-processing';
import { gfxModule05ShadersMipmaps } from './05-shaders-texture-filtering-anisotropic-mips';
import { gfxModule06PbrMicrofacet } from './06-pbr-microfacet-brdf-ibl';
import { gfxModule07ShadowsDeferredGi } from './07-shadows-deferred-clustered-global-illum';
import { gfxModule08MonteCarloMis } from './08-monte-carlo-rendering-equation-mis';
import { gfxModule09PathTracingRestir } from './09-ray-path-tracing-bvh-restir-denoising';
import { gfxModule10SkinningXpbd } from './10-animation-skinning-xpbd-physics';
import { gfxModule11VulkanWorkGraphs } from './11-vulkan-webgpu-mesh-shaders-frame-pacing';

export const computerGraphicsSubject: Subject = {
  id: 'computer-graphics',
  title: 'Computer Graphics',
  shortTitle: 'Comp Graphics',
  description:
    'Complete 11-chapter Computer Graphics course: Light, Color Science, Tone Mapping & Radiometry (CIE XYZ, sRGB/Display P3/Rec.2020/ACEScg, EOTF/OETF, HDR PQ/HLG, ACES/AgX & SI Radiometry), Transforms, Projections, Reverse-Z & Quaternions (Projective RP3, Infinite Reverse-Z FP32 Depth, Gimbal Lock, SLERP & Normal Matrices), Rasterization, Clipping, Z-Buffer & Anti-Aliasing (Guard Bands, Edge Functions, Perspective-Correct Barycentrics, Early-Z/Hi-Z, MSAA & TAA Motion Vectors), Curves, Subdivision, SDFs & Geometry Processing (Bezier/De Casteljau, B-splines/NURBS, Half-Edge Meshes, Catmull-Clark/Loop, QEM, SDF Sphere Tracing & Nanite Cluster DAGs), Shaders, Texture Filtering, Anisotropic Mips & TBN (SIMD Occupancy, ddx/ddy Derivatives, Anisotropic Filtering, BCn/ASTC & Normal/Parallax Mapping), PBR, Microfacet BRDF & Image-Based Lighting (Cook-Torrance GGX/Schlick/Smith, Kulla-Conty Multi-Scattering, Clearcoat/Anisotropy & Karis Split-Sum IBL), Shadows, Deferred, Clustered & Global Illumination (PCF/PCSS, Cascaded & Virtual Shadow Maps, Deferred G-Buffer vs. Clustered Forward+, SSAO/GTAO, DDGI & Radiance Cascades), Monte Carlo, Rendering Equation & Veach MIS (Solid-Angle/Area Jacobian, Importance Sampling, Balance/Power Heuristics, Sobol/STBN Blue Noise & Russian Roulette), Ray/Path Tracing, SAH BVH, ReSTIR & Denoising (Watertight Ray-Triangle, CWBVH, NEE/MIS Path Tracing, ReSTIR DI/GI, SVGF & Neural Ray Reconstruction), Animation, Skinning & XPBD Physics (LBS vs. Dual Quaternion Skinning, Blendshapes/PSD, Symplectic Euler/Verlet, XPBD & GPU Cloth), and Vulkan, WebGPU, Mesh Shaders & Frame Pacing (Pipeline Barriers, Render Graphs, Bindless Descriptors, Task/Mesh Shaders, Work Graphs, TBDR, DLSS/FSR & RenderDoc/Nsight Profiling).',
  status: 'active',
  modules: [
    { ...gfxModule01ColorRadiometry, number: 1 },
    { ...gfxModule02TransformsQuat, number: 2 },
    { ...gfxModule03RasterizationAa, number: 3 },
    { ...gfxModule04GeometrySubdiv, number: 4 },
    { ...gfxModule05ShadersMipmaps, number: 5 },
    { ...gfxModule06PbrMicrofacet, number: 6 },
    { ...gfxModule07ShadowsDeferredGi, number: 7 },
    { ...gfxModule08MonteCarloMis, number: 8 },
    { ...gfxModule09PathTracingRestir, number: 9 },
    { ...gfxModule10SkinningXpbd, number: 10 },
    { ...gfxModule11VulkanWorkGraphs, number: 11 },
  ],
};
