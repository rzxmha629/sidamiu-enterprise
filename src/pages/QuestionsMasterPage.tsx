import React from 'react';
import QuestionsMaster from '../components/QuestionsMaster';
import { questionService } from '../services/question.service';
import type { IKLQuestion } from '../types';

export default function QuestionsMasterPage() {
  const [questions, setQuestions] = React.useState<IKLQuestion[]>([]);
  const [isLoading, setIsLoading] = React.useState(false);

  React.useEffect(() => {
    const fetchQuestions = async () => {
      setIsLoading(true);
      try {
        const data = await questionService.getAll();
        setQuestions(data);
      } catch (error) {
        console.error('Failed to fetch questions:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchQuestions();
  }, []);

  if (isLoading) {
    return <div className="flex items-center justify-center h-64">Loading...</div>;
  }

  return <QuestionsMaster language="id" />;
}