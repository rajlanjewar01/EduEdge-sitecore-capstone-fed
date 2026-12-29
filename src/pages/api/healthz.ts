import { HealthcheckMiddleware } from '@sitecore-jss/sitecore-jss-nextjs/monitoring';

const handler = new HealthcheckMiddleware().getHandler();

export default handler;
