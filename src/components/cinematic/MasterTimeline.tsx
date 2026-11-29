import React from 'react';
import { IntroScene } from './IntroScene';
import { HelloScene } from './HelloScene';
import { PortraitDrawScene } from './PortraitDrawScene';
import { IdentityScene } from './IdentityScene';
import { ProfessionScene } from './ProfessionScene';
import { DomainScene } from './DomainScene';
import { ToggleScene } from './ToggleScene';
import { ServicesScene } from './ServicesScene';
import { WorkflowScene } from './WorkflowScene';
import { EditorialScene } from './EditorialScene';
import { FinalScene } from './FinalScene';

interface MasterTimelineProps {
  toggleInteractive: boolean;
  onExplore: () => void;
  onReplay: () => void;
  onContact: () => void;
}

export const MasterTimeline: React.FC<MasterTimelineProps> = ({
  toggleInteractive,
  onExplore,
  onReplay,
  onContact,
}) => {
  return (
    <>
      <IntroScene />
      <HelloScene />
      <PortraitDrawScene />
      <IdentityScene />
      <ProfessionScene />
      <DomainScene />
      <ToggleScene interactive={toggleInteractive} />
      <ServicesScene />
      <WorkflowScene />
      <EditorialScene />
      <FinalScene onExplore={onExplore} onReplay={onReplay} onContact={onContact} />
    </>
  );
};
