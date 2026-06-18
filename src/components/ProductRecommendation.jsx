import { ExternalLink } from 'lucide-react';

export default function ProductRecommendation({ recommendation }) {
  if (!recommendation) return null;

  return (
    <div className="product-recommendation">
      <div className="product-rec-header">
        <span className="product-rec-icon">{recommendation.icon || '💡'}</span>
        <div>
          <span className="product-rec-label">Recommended for you</span>
          <h4 className="product-rec-name">{recommendation.product}</h4>
        </div>
      </div>
      <p className="product-rec-why">{recommendation.why}</p>
      <button className="product-rec-cta">
        {recommendation.cta}
        <ExternalLink size={14} />
      </button>
    </div>
  );
}
