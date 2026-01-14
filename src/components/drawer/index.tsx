import React, { ReactElement, useState } from 'react';
import { Drawer } from 'antd';

type CustomDrawerProps = {
  component: React.ElementType;
  componentProps?: any;
  title?: string;
  size?: 'default' | 'large';
  trigger: ReactElement;
  width?: number;
  placement?: 'left' | 'right' | 'top' | 'bottom';
};

const CustomDrawer: React.FC<CustomDrawerProps> = ({
  component: Component,
  componentProps,
  title,
  size,
  width,
  trigger,
  placement = 'right',
}) => {
  const [open, setOpen] = useState(false);

  const showDrawer = () => setOpen(true);
  const closeDrawer = () => setOpen(false);

  const TriggerComponent = React.cloneElement(
    trigger as React.ReactElement<{ onClick: () => void }>,
    { onClick: showDrawer }
  );

  return (
    <>
      {TriggerComponent}
      <Drawer
        maskClosable={false}
        placement={placement}
        width={width || (size === 'default' ? 378 : 620)}
        title={title || null}
        onClose={closeDrawer}
        open={open}
        classNames={{ body: 'custom-drawer-body' }}
        destroyOnClose
      >
        <Component {...componentProps} onCloseDrawer={closeDrawer} />
      </Drawer>
    </>
  );
};

export default CustomDrawer;
