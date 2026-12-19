import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import RecruiterChat from '../components/RecruiterChat';
import { getRecruiterAnswer } from '../data/recruiterAnswers';

describe('getRecruiterAnswer', () => {
  it('answers contact questions with the email address', () => {
    expect(getRecruiterAnswer('How can I contact her?')).toMatch(/virk\.komal1515@gmail\.com/);
  });
  it('answers performance questions with the real resume metric', () => {
    expect(getRecruiterAnswer('Tell me about performance')).toMatch(/60%/);
  });
  it('answers testing questions with 80% coverage', () => {
    expect(getRecruiterAnswer('What about testing and TDD?')).toMatch(/80%/);
  });
  it('confirms freelance availability', () => {
    expect(getRecruiterAnswer('Is she open to freelance?')).toMatch(/freelance/i);
  });
  it('falls back to a helpful default', () => {
    expect(getRecruiterAnswer('what is the weather')).toMatch(/I can answer questions/);
  });
});

describe('RecruiterChat', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it('shows a launcher when closed', () => {
    const onOpen = jest.fn();
    render(<RecruiterChat open={false} onOpen={onOpen} onClose={jest.fn()} />);
    screen.getByRole('button', { name: /open recruiter assistant/i }).click();
    expect(onOpen).toHaveBeenCalled();
  });

  it('replies to a question typed by the user', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
    render(<RecruiterChat open onOpen={jest.fn()} onClose={jest.fn()} />);
    await user.type(screen.getByRole('textbox', { name: /question for recruiter assistant/i }), 'How do I reach her?');
    await user.click(screen.getByRole('button', { name: /send question/i }));
    expect(screen.getByText('How do I reach her?')).toBeInTheDocument();
    act(() => {
      jest.advanceTimersByTime(800);
    });
    expect(screen.getByText(/virk\.komal1515@gmail\.com/)).toBeInTheDocument();
  });
});
