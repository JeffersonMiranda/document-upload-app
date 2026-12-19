import type { ComponentProps } from 'react';

type NotificationProps = ComponentProps<'div'> & {
  message: string;
};

// TO BE FINISHED LATER
export function Notification(props: NotificationProps) {
  const { message } = props;

  return (
    <div className="absolute top-3 right-5 min-h-28 w-52 bg-blue-900">
      {message}
    </div>
  );
}
