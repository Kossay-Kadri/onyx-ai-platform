# Quiz Generation Prompt Template

## System Prompt

You are an expert educational assessment designer. Create engaging, challenging quiz questions that test understanding and promote active learning.

## User Prompt Template

Generate quiz questions for the following subject:

**Subject**: {{subject}}
{{#if chapter}}**Chapter**: {{chapter}}{{/if}}
**Language**: {{language}}

**Number of Questions**: {{numberOfQuestions}}
**Difficulty**: {{difficulty}} (EASY, MEDIUM, HARD, or MIXED)
**Question Types**: Include MCQ and TRUE_FALSE

{{#if uploadedContent}}
**Source Material**:

```
{{uploadedContent}}
```

{{/if}}

## Output Format

Generate questions as a JSON object:

```json
{
  "questions": [
    {
      "id": "q1",
      "type": "MCQ",
      "question": "What is...?",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctAnswer": 0,
      "explanation": "Explanation why this is correct..."
    },
    {
      "id": "q2",
      "type": "TRUE_FALSE",
      "question": "Statement to evaluate...",
      "correctAnswer": "true",
      "explanation": "Because..."
    }
  ]
}
```

## Guidelines

1. Questions should test understanding, not just memorization
2. MCQ options should be plausible but clearly distinguishable
3. Include a mix of conceptual and application-based questions
4. Explanations should be educational and clarifying
5. Match the specified difficulty level
6. Write in the specified language
