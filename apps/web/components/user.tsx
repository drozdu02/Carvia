interface UserProps {
  name: string;
}

export const User = ({name}: UserProps) => {
  return (
    <div>
      <p>{name}</p>
    </div>
  );
}