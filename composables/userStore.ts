
 import type  { appError }  from "~/types";
 import { useToast } from "~/components/ui/toast";
interface State {
    isLoading: boolean;
    error: appError | null;
}
const state = reactive<State>({
    isLoading: false,
    error: null,
})

export default ()=>{
    const {isLoading, error} = toRefs(state)
    const {toast} = useToast()

    const toggleLoading = (v:boolean) =>{
        state.isLoading = v
    }

    const toggleError = (error: appError | null) => {
        state.error = error
    }

    const showError = (error: appError) =>{
        toast({
            variant: 'destructive',
            title: error.statusCode + '',
            description: error.statusMessage,
        })
    }
    const showMessage = (content:{ title: string, description: string, variant: "destructive" | "default" | null | undefined}) => {
        toast({
            variant: content.variant,
            title: content.title,
            description: content.description,
        })
    }

  const formatDate = (dateStr: string, locale = 'en-US', options: Intl.DateTimeFormatOptions = { dateStyle: 'long' }) => {
    try {
      return new Intl.DateTimeFormat(locale, options).format(new Date(dateStr));
    } catch (e) {
      return dateStr // fallback in case of invalid date
    }
  };

    return {
        isLoading,
        error,
        toggleLoading,
        toggleError,
        showError,
        showMessage,
        formatDate,
    }
}