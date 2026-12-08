import * as z from 'zod';

export const BookSchema = z.strictObject({
  id: z.number().int().positive(),
  title: z.string().trim().min(1),
  author: z.string().trim().min(3),
  genre: z.string().trim().min(4),
  read: z.boolean(),
});

export default function checkIsValidBook(book) {
  const { success } = BookSchema.safeParse(book);

  return success;
}
