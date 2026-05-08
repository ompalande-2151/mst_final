import * as React from 'react';
import Button from '@mui/material/Button';
import Popover from '@mui/material/Popover';
import PopupState, { bindTrigger, bindPopover } from 'material-ui-popup-state';
import { reactIcons } from '@/utils/icons';
import { dropNavLinks } from '@/utils/constants';

export default function PopperDropDown() {
  return (
    <PopupState variant="popover" popupId="demo-popup-popover">
      {(popupState) => (
        <div>
          <Button sx={{ color: 'white' }} {...bindTrigger(popupState)}>
            <button className="flex-center gap-2 text-12 text-[#ffecc6] hover:underline">
              <span className="text-xl">{reactIcons.setting}</span> Account
            </button>
          </Button>
          <Popover
            {...bindPopover(popupState)}
            anchorOrigin={{
              vertical: 'bottom',
              horizontal: 'center',
            }}
            transformOrigin={{
              vertical: 'top',
              horizontal: 'center',
            }}
          >
            <div className="text-12">
              {dropNavLinks.map((item, index) => (
                <p
                  key={index}
                  className="border-b border-gray-200 px-3 py-[6px] font-medium"
                >
                  {item.title}
                </p>
              ))}
            </div>
          </Popover>
        </div>
      )}
    </PopupState>
  );
}
