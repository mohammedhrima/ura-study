type EmptyStateProps = {
  kicker?: string;
  title: string;
  text?: string;
};

function EmptyState(props: EmptyStateProps) {
  return (
    <div className="empty-state">
      {props.kicker ? <p className="kicker">{props.kicker}</p> : null}
      <h2>{props.title}</h2>
      {props.text ? <p className="lead">{props.text}</p> : null}
    </div>
  );
}

export default EmptyState;
