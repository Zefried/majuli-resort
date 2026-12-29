import { Helmet } from "react-helmet-async";
import { SITE_CONFIG } from "../utils/whatsapp";

type SeoProps = {
  title: string;
  description: string;
};

const Seo = ({ title, description }: SeoProps) => (
  <Helmet>
    <title>{title}</title>
    <meta name="description" content={description} />
    <meta name="robots" content="index, follow" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content={SITE_CONFIG.fullName} />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content={title} />
    <meta name="twitter:description" content={description} />
  </Helmet>
);

export default Seo;
