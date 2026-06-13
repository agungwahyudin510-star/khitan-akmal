import InvitationClient from "./InvitationClient";

interface Props {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ to?: string }>;
}

export default async function InvitationPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const { to } = await searchParams;

  const guestName = to ? decodeURIComponent(to) : "Tamu Undangan";

  return <InvitationClient guestName={guestName} slug={slug} />;
}