export interface CardProps {
  title: string;
  description?: string;
  isLoading?: boolean;
  isEmpty?: boolean;
  imageUrl?: string;
}

export const Card = ({
  title,
  description,
  isLoading = false,
  isEmpty = false,
  imageUrl,
}: CardProps) => {
  if (isLoading) {
    return <div className="card card-loading">Loading...</div>;
  }

  if (isEmpty) {
    return <div className="card card-empty">No data available</div>;
  }

  return (
    <div className="card">
      {imageUrl && <img src={imageUrl} alt={title} />}

      <h3>{title}</h3>

      {description && <p>{description}</p>}
    </div>
  );
};