import type { Module } from '@/types/content';
import { sensorsAndCalibrationTopic } from './sensorsAndCalibration';
import { ros2DdsRealtimeControlTopic } from './ros2DdsRealtimeControl';

export const roboModule04SensorsRos2: Module = {
  id: '04-sensors-actuators-ros2-dds-realtime',
  number: 4,
  title: 'Sensors, Actuators, ROS 2 DDS & Real-Time Control',
  subtitle:
    'IMU bias and Allan variance plots, LiDAR rolling-shutter deskewing, ToF multipath and 6-axis F/T gravity compensation, ROS 2 DDS QoS compatibility, deterministic 1 kHz PREEMPT_RT ros2_control loops, and zero-copy iceoryx/Zenoh SHM.',
  prerequisites:
    'Chapters 1–3 (frame transforms, gravity wrenches, and motor torque control).',
  status: 'ready',
  topics: [sensorsAndCalibrationTopic, ros2DdsRealtimeControlTopic],
};
