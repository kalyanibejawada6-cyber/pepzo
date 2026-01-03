'use client';

import { useState, useTransition, useEffect } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import type { InterviewRole, InterviewProgress } from '@/types';
import { getInterviewFeedback, FormState } from '@/lib/actions';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import {
  Loader2,
  ThumbsUp,
  ThumbsDown,
  Lightbulb,
  Sparkles,
  ArrowRight,
  CheckCircle,
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Progress } from '@/components/ui/progress';

const initialState: FormState = {
  message: '',
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Getting Feedback...
        </>
      ) : (
        'Submit Answer'
      )}
    </Button>
  );
}

export default function InterviewClient({ role }: { role: InterviewRole }) {
  const router = useRouter();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [formState, formAction] = useFormState(getInterviewFeedback, initialState);
  const [isPending, startTransition] = useTransition();

  const currentQuestion = role.questions[currentQuestionIndex];
  const totalQuestions = role.questions.length;
  const progressValue = ((currentQuestionIndex + 1) / totalQuestions) * 100;

  useEffect(() => {
    if (formState.data && !formState.error) {
      try {
        const savedProgress: InterviewProgress[] = JSON.parse(
          localStorage.getItem('interviewProgress') || '[]'
        );
        const newProgress: InterviewProgress = {
          date: new Date().toISOString(),
          role: role.name,
          question: currentQuestion,
          strengths: formState.data.strengths?.split('\n').filter(Boolean).length || 0,
          weaknesses: formState.data.weaknesses?.split('\n').filter(Boolean).length || 0,
        };
        localStorage.setItem(
          'interviewProgress',
          JSON.stringify([...savedProgress, newProgress])
        );
      } catch (error) {
        console.error('Failed to save progress to localStorage', error);
      }
    }
  }, [formState, currentQuestion, role.name]);

  const handleNextQuestion = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      formState.message = '';
      formState.data = undefined;
    } else {
      setIsFinished(true);
    }
  };

  if (isFinished) {
    return (
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle className="font-headline text-2xl text-center">
            Interview Complete!
          </CardTitle>
          <CardDescription className="text-center">
            Congratulations on finishing the mock interview for the {role.name} role.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex justify-center">
            <CheckCircle className="h-24 w-24 text-green-500"/>
        </CardContent>
        <CardFooter className="flex-col gap-4">
            <p className="text-sm text-muted-foreground">You can review your progress on the dashboard.</p>
          <Button onClick={() => router.push('/dashboard')} className="w-full">
            Go to Dashboard
          </Button>
        </CardFooter>
      </Card>
    );
  }

  return (
    <div className="w-full max-w-4xl space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-xl">
            Role: {role.name}
          </CardTitle>
          <CardDescription>
            Question {currentQuestionIndex + 1} of {totalQuestions}
          </CardDescription>
          <Progress value={progressValue} className="w-full" />
        </CardHeader>
        <CardContent>
          <p className="text-lg font-semibold">{currentQuestion}</p>
        </CardContent>
      </Card>

      {formState.data ? (
        <div className="space-y-4">
          <Card>
             <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2 text-primary">
                    <Sparkles />
                    Your Personalized Feedback
                </CardTitle>
             </CardHeader>
             <CardContent className="space-y-6">
                <div className="space-y-2">
                    <h3 className="font-semibold flex items-center gap-2"><ThumbsUp className="text-green-500" />Strengths</h3>
                    <p className="text-muted-foreground whitespace-pre-line">{formState.data.strengths}</p>
                </div>
                 <div className="space-y-2">
                    <h3 className="font-semibold flex items-center gap-2"><ThumbsDown className="text-red-500"/>Weaknesses</h3>
                    <p className="text-muted-foreground whitespace-pre-line">{formState.data.weaknesses}</p>
                </div>
                 <div className="space-y-2">
                    <h3 className="font-semibold flex items-center gap-2"><Lightbulb className="text-yellow-500"/>Actionable Suggestions</h3>
                    <p className="text-muted-foreground whitespace-pre-line">{formState.data.suggestions}</p>
                </div>
             </CardContent>
          </Card>
          <Button onClick={handleNextQuestion} className="w-full">
            {currentQuestionIndex < totalQuestions - 1 ? 'Next Question' : 'Finish Interview'}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      ) : (
        <Card>
          <form
            action={(formData) => {
              startTransition(() => {
                formAction(formData);
              });
            }}
          >
            <CardContent className="pt-6 space-y-4">
              <div className="space-y-2">
                <Label htmlFor="answer">Your Answer</Label>
                <Textarea
                  id="answer"
                  name="answer"
                  placeholder="Structure your answer clearly..."
                  rows={8}
                  required
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="communicationSkills">Communication Skills</Label>
                  <Select name="communicationSkills" defaultValue="clear">
                    <SelectTrigger>
                      <SelectValue placeholder="Select communication style" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="clear">Clear and concise</SelectItem>
                      <SelectItem value="engaging">Engaging and confident</SelectItem>
                      <SelectItem value="unclear">A bit unclear</SelectItem>
                      <SelectItem value="nervous">Nervous</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="toneOfVoice">Tone of Voice</Label>
                  <Select name="toneOfVoice" defaultValue="professional">
                    <SelectTrigger>
                      <SelectValue placeholder="Select tone" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="professional">Professional</SelectItem>
                      <SelectItem value="enthusiastic">Enthusiastic</SelectItem>
                      <SelectItem value="monotone">Monotone</SelectItem>
                      <SelectItem value="hesitant">Hesitant</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              {formState?.error && (
                <Alert variant="destructive">
                  <AlertTitle>Error</AlertTitle>
                  <AlertDescription>{formState.message}</AlertDescription>
                </Alert>
              )}
            </CardContent>
            <CardFooter>
              <SubmitButton />
            </CardFooter>
          </form>
        </Card>
      )}
    </div>
  );
}
