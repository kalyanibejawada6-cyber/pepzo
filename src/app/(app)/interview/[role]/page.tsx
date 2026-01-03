import { interviewRoles } from '@/lib/questions';
import InterviewClient from '@/components/interview-client';
import { notFound } from 'next/navigation';

export default function InterviewRolePage({
  params,
}: {
  params: { role: string };
}) {
  const role = interviewRoles.find((r) => r.id === params.role);

  if (!role) {
    notFound();
  }

  return (
    <div className="flex flex-1 justify-center items-start p-4 md:p-8">
      <InterviewClient role={role} />
    </div>
  );
}

export function generateStaticParams() {
  return interviewRoles.map((role) => ({
    role: role.id,
  }));
}
