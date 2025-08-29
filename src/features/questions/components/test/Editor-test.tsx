import { useForm } from "react-hook-form"
import * as z from "zod"
import { 
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage 
} from "@/components/ui/form"
import { Tiptap } from "@/features/questions/components/test/Tiptap-test"

export const Editor = () => {

  const formSchema = z.object({
    description: z.string()
  })

  const form = useForm<z.infer<typeof formSchema>>({
    mode: "onChange",
    defaultValues: {
      description: ""
    }
  })
  return (
    <>
      <Form {...form}>
        <form>
          <FormField 
              control={form.control}
              name="description"
              render={({ field }) => (
                  <FormItem>
                      <FormLabel>Description</FormLabel>
                      <FormControl>
                        <Tiptap 
                          description={field.value}
                          onChange={field.onChange} 
                        />
                      </FormControl>
                      <FormMessage />
                  </FormItem>
              )}
          />
        </form>
      </Form>
    </>
  )
}
