import type { Module } from '@/types/content';
import { lagrangianAndFeatherstoneTopic } from './lagrangianAndFeatherstone';
import { contactFrictionAndImpedanceTopic } from './contactFrictionAndImpedance';

export const roboModule03DynamicsContact: Module = {
  id: '03-robot-dynamics-featherstone-contact',
  number: 3,
  title: 'Robot Dynamics, Featherstone O(n) & Contact Physics',
  subtitle:
    'Euler–Lagrange & Newton–Euler manipulator equations, O(n) Featherstone RNEA/ABA and CRBA in Pinocchio and MuJoCo, nonholonomic Pfaffian constraints, Coulomb friction cones & QP pyramids, LCP vs. soft contact, and QDD impedance.',
  prerequisites:
    'Chapters 1–2 (spatial twists/wrenches, Jacobians, and torque duality τ = Jᵀf).',
  status: 'ready',
  topics: [lagrangianAndFeatherstoneTopic, contactFrictionAndImpedanceTopic],
};
