import Link from 'next/link';
import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { interviewRoles } from '@/lib/questions';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight } from 'lucide-react';

export default function InterviewPage() {
  return (
    <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="font-headline text-3xl font-bold tracking-tight">
          Choose Your Role
        </h2>
      </div>
      <p className="text-muted-foreground">
        Select a job role to start your mock interview. Each role has a curated
        set of questions.
      </p>
      <div className="grid gap-6 pt-4 sm:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3">
        {interviewRoles.map((role) => {
          const image = PlaceHolderImages.find((img) => img.id === role.imageId);
          return (
            <Card key={role.id} className="flex flex-col">
              <CardHeader className="p-0">
                {image && (
                  <Image
                    src={image.imageUrl}
                    alt={image.description}
                    data-ai-hint={image.imageHint}
                    width={600}
                    height={400}
                    className="rounded-t-lg object-cover"
                  />
                )}
              </CardHeader>
              <div className="flex flex-1 flex-col p-6">
                <CardTitle className="font-headline">{role.name}</CardTitle>
                <CardDescription className="mt-2 flex-1">
                  {role.description}
                </CardDescription>
                <CardFooter className="mt-6 p-0">
                  <Button asChild className="w-full">
                    <Link href={`/interview/${role.id}`}>
                      Start Interview
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardFooter>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
