import { useParams } from 'react-router-dom';
import AuthorityDashboard from './AuthorityDashboard';

const AuthorityDashboardWrapper = () => {
  const { department } = useParams();

  return <AuthorityDashboard department={department} />;
};

export default AuthorityDashboardWrapper;