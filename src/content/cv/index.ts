import type { Subject } from '@/types/content';
import { cvModule01ImageFormation } from './01-image-formation-color-filtering';
import { cvModule02FeaturesHomography } from './02-local-features-matching-homography';
import { cvModule03PinholeCalibration } from './03-pinhole-camera-calibration-metrology';
import { cvModule04EpipolarSfm } from './04-epipolar-geometry-stereo-sfm';
import { cvModule05OpticalFlowTracking } from './05-motion-optical-flow-tracking';
import { cvModule06VisualBackbones } from './06-visual-backbones-cnns-to-vits';
import { cvModule07ObjectDetection } from './07-object-detection-rcnn-yolo-detr';
import { cvModule08SegmentationSam } from './08-image-video-segmentation-sam';
import { cvModule09VideoClipVlms } from './09-video-understanding-clip-vlms';
import { cvModule10Nerf3dgs } from './10-neural-3d-nerf-3dgs-control';
import { cvModule11EdgeCvProduction } from './11-production-edge-cv-systems';

export const computerVisionSubject: Subject = {
  id: 'computer-vision',
  title: 'Computer Vision',
  shortTitle: 'Comp Vision',
  description:
    'Complete 11-chapter Computer Vision course: Image Formation, CMOS Bayer Demosaicing, HDR/Gamma, Color Spaces (RGB/HSV/CIE Lab/YCbCr) & Separable/Bilateral Filtering; Local Features (Harris/Shi-Tomasi, DoG SIFT, ORB), Lowe Ratio Test, RANSAC & Normalized DLT Homography; Pinhole Camera Model, Intrinsics/Extrinsics, Lens Distortion, Zhang Calibration & 3D Metrology; Epipolar Geometry (E/F Matrices), Normalized 8-Point, Rectified Stereo SGM, PnP, Bundle Adjustment & COLMAP/DUSt3R/VGGT SfM; Motion, Optical Flow (Lucas–Kanade, Horn–Schunck, RAFT), SORT/ByteTrack MOT & CoTracker; Visual Backbones (ResNet/ConvNeXt, ViT/DeiT, Swin, DINOv2 & AnyRes/NaViT); Object Detection (IoU/GIoU/CIoU, COCO mAP, Faster R-CNN, YOLO & DETR/Grounding DINO); Image & Video Segmentation (U-Net, Mask2Former, SAM/SAM 2 Memory Prompting & Open-Vocab Grounding); Video Understanding (TimeSformer/VideoMAE), CLIP/SigLIP Contrastive Alignment & VLM Connectors/POPE Diagnostics; Neural 3D Reconstruction (NeRF, 3D Gaussian Splatting, 4D Dynamic Scenes), ControlNet & Depth Anything V2; and Production/Edge CV Systems (Zero-Copy NVDEC/DALI, TensorRT INT8 PTQ, Dynamic Batching/NMS Tail Latency & Sim-to-Real Fleet Observability).',
  status: 'active',
  modules: [
    { ...cvModule01ImageFormation, number: 1 },
    { ...cvModule02FeaturesHomography, number: 2 },
    { ...cvModule03PinholeCalibration, number: 3 },
    { ...cvModule04EpipolarSfm, number: 4 },
    { ...cvModule05OpticalFlowTracking, number: 5 },
    { ...cvModule06VisualBackbones, number: 6 },
    { ...cvModule07ObjectDetection, number: 7 },
    { ...cvModule08SegmentationSam, number: 8 },
    { ...cvModule09VideoClipVlms, number: 9 },
    { ...cvModule10Nerf3dgs, number: 10 },
    { ...cvModule11EdgeCvProduction, number: 11 },
  ],
};
