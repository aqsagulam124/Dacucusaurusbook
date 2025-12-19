import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  tutorialSidebar: [
    {
      type: 'doc',
      id: 'introduction',
      label: 'Course Introduction',
    },

    {
      type: 'category',
      label: 'Foundations of Physical AI',
      collapsible: true,
      collapsed: false,
      items: [
        'physical-ai/what-is-physical-ai',
        'physical-ai/embodied-intelligence',
        'physical-ai/learning-vs-programming',
      ],
    },

    {
      type: 'category',
      label: 'Humanoid Robotics Basics',
      collapsible: true,
      collapsed: true,
      items: [
        'humanoid/overview',
        'humanoid/robot-structure',
        'humanoid/degrees-of-freedom',
      ],
    },

    {
      type: 'category',
      label: 'Sensors & Actuators',
      collapsible: true,
      collapsed: true,
      items: [
        'hardware/sensors',
        'hardware/actuators',
        'hardware/perception-systems',
      ],
    },

    {
      type: 'category',
      label: 'Control & Motion',
      collapsible: true,
      collapsed: true,
      items: [
        'control/kinematics',
        'control/dynamics',
        'control/locomotion',
        'control/balance',
      ],
    },

    {
      type: 'category',
      label: 'AI for Humanoid Robots',
      collapsible: true,
      collapsed: true,
      items: [
        'ai/reinforcement-learning',
        'ai/imitation-learning',
        'ai/vision-language-action-models',
      ],
    },

    {
      type: 'category',
      label: 'Simulation & Tools',
      collapsible: true,
      collapsed: true,
      items: [
        'tools/simulation',
        'tools/ros',
        'tools/gazebo-mujoco',
      ],
    },

    {
      type: 'category',
      label: 'Projects & Case Studies',
      collapsible: true,
      collapsed: true,
      items: [
        'projects/humanoid-walking',
        'projects/manipulation',
        'projects/real-world-deployment',
      ],
    },

    {
      type: 'doc',
      id: 'resources',
      label: 'Resources & References',
    },
  ],
};

export default sidebars;
