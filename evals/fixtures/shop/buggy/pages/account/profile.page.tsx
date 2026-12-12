import { AccountNav } from '~/components/common/account-nav';
import { PageHeader } from '~/components/common/page-header';
import { Alert } from '~/components/ui/alert';
import { Skeleton } from '~/components/ui/skeleton';
import { ProfileForm } from '~/account/profile-form';
import { useProfile } from '~/account/use-profile';

export default function ProfilePage() {
  const { profile, loading, errors, save, saving, saveErrors } = useProfile();

  if (loading) return <Skeleton lines={4} />;

  if (!profile) {
    return <Alert tone="error">{errors[0]?.message ?? 'We could not load your profile.'}</Alert>;
  }

  return (
    <main>
      <PageHeader title="Profile" description="Your details are used on receipts and deliveries." />
      <AccountNav />
      {saveErrors.length > 0 ? <Alert tone="error">{saveErrors[0]?.message}</Alert> : null}
      <ProfileForm user={profile} saving={saving} onSave={save} />
    </main>
  );
}
