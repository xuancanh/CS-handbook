import type { Subject } from '@/types/content';
import { roboModule01Se3LieAlgebra } from './01-rigid-body-geometry-so3-se3-lie';
import { roboModule02KinematicsIk } from './02-forward-inverse-kinematics-jacobians';
import { roboModule03DynamicsContact } from './03-robot-dynamics-featherstone-contact';
import { roboModule04SensorsRos2 } from './04-sensors-actuators-ros2-dds-realtime';
import { roboModule05KalmanParticle } from './05-state-estimation-kalman-ekf-particle';
import { roboModule06FactorGraphSlam } from './06-vio-pose-graph-factor-graph-slam';
import { roboModule07SamplingPlanning } from './07-cspace-collision-rrt-star-sampling';
import { roboModule08TrajOptToppra } from './08-trajectory-optimization-splines-toppra';
import { roboModule09PidLqrMpc } from './09-feedback-control-pid-lqr-mpc-wbc';
import { roboModule10SimToRealVla } from './10-sim-to-real-rl-foundation-vla';
import { roboModule11SafetyCbfOps } from './11-robot-safety-cbfs-field-ops';

export const roboticsSubject: Subject = {
  id: 'robotics',
  title: 'Robotics',
  shortTitle: 'Robotics',
  description:
    'Complete 11-chapter Robotics course: Rigid-Body Geometry, SO(3), SE(3) & Lie Algebras (REP-105 TF2 Frame Trees, Quaternions & SLERP, Rodrigues Exp/Log & Adjoint Twists), Forward & Inverse Kinematics (DH vs. Product of Exponentials, Jacobians, Torque Duality, Damped Least Squares IK & Null-Space Redundancy), Robot Dynamics & Contact Physics (Euler-Lagrange, Featherstone O(n) RNEA/ABA & CRBA, Pinocchio/MuJoCo, Friction Cones, LCP/Soft Contact & QDD Impedance), Sensors, Actuators & ROS 2 Real-Time Control (IMU Allan Variance, LiDAR Deskewing, 6-Axis F/T, DDS QoS, PREEMPT_RT 1 kHz ros2_control & Zero-Copy iceoryx/Zenoh SHM), State Estimation (Bayes & Joseph-Form Kalman Filters, Mahalanobis Gating, ESKF/IEKF on SE2(3), UKF, Particle Filters & IMU Preintegration), VIO & Factor-Graph SLAM (Occupancy Grids, ICP/NDT, MSCKF, Sparse Pose-Graph Optimization, GTSAM/iSAM2, Robust Loop Closure, FAST-LIO2 & 3DGS SLAM), C-Space & Sampling Planners (Minkowski Sums, BVH/GJK/EPA Collision Checking, PRM, RRT-Connect, RRT*/BIT* & Dubins/Reeds-Shepp Steering), Trajectory Optimization & TOPP-RA (Minimum-Snap Differential Flatness, B-Splines, iLQR/DDP, TrajOpt/CHOMP & Time-Optimal Scaling), Feedback Control (Lyapunov Stability, Industrial PID, LQR Riccati, OSQP/acados MPC & Whole-Body Control), Sim-to-Real RL & Foundation VLAs (Isaac Lab/MuJoCo MJX, Domain Randomization, RMA, Diffusion Policies, Action Chunking, OpenVLA/pi0 & Async RT Stacks), and Robot Safety, CBFs & Field Operations (ISO 10218/15066, Control Barrier Function QP Filters, Safety PLCs/STO, MCAP/Foxglove Telemetry, PTP Clock-Skew Postmortems & Shadow Validation).',
  status: 'active',
  modules: [
    { ...roboModule01Se3LieAlgebra, number: 1 },
    { ...roboModule02KinematicsIk, number: 2 },
    { ...roboModule03DynamicsContact, number: 3 },
    { ...roboModule04SensorsRos2, number: 4 },
    { ...roboModule05KalmanParticle, number: 5 },
    { ...roboModule06FactorGraphSlam, number: 6 },
    { ...roboModule07SamplingPlanning, number: 7 },
    { ...roboModule08TrajOptToppra, number: 8 },
    { ...roboModule09PidLqrMpc, number: 9 },
    { ...roboModule10SimToRealVla, number: 10 },
    { ...roboModule11SafetyCbfOps, number: 11 },
  ],
};
