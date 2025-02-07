import { render } from 'test-utils';
import { UserIdenticon } from '..';
import { blo } from 'blo';

jest.mock('blo', () => ({
  blo: jest.fn().mockReturnValue('data:image/svg+xml;base64,mockSvgData'),
}));

describe('UserIdenticon', () => {
  it('formats non-0x username correctly', () => {
    render(<UserIdenticon username="123" />);
    expect(blo).toHaveBeenCalledWith('0x123', 20);
  });

  it('uses existing 0x prefix in username', () => {
    render(<UserIdenticon username="0x123" />);
    expect(blo).toHaveBeenCalledWith('0x123', 20);
  });
});
