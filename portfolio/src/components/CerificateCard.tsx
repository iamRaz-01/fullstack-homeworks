import "./Certificate.css";

type CertificateCardProps = {
  title: string;
  company: string;
  date: string;
  link: string;
};

function CertificateCard({
  title,
  company,
  date,
  link,
}: CertificateCardProps) {
  return (
    <div className="certificate-card">

      <div className="certificate-content">

        <h2>{title}</h2>

        <p>{company}</p>

        <span>{date}</span>

        <a href={link} target="_blank">
          View Certificate →
        </a>

      </div>

    </div>
  );
}

export default CertificateCard;