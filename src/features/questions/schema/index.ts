import * as z from "zod"

export const QuestionSchema = z.object({
    title: z.string()
      .min(1, { message: "Title is missing." })
      .min(15, { message: "Title must be at least 15 characters." }),
    type: z.enum(["private", "public"], {
        message: "Type must be either 'private' or 'public'."
    }),
    description: z.string()
        .min(100, { message: "Description must be at least 100 characters."}),
    offerType: z.enum(["bounty", "free"], {
        message: "Offer type must be either 'bounty' or 'free'."
    }),
    price: z.number().gte(1, {
        message: "Minimum price is USD$1.00"
    }) 
  })

