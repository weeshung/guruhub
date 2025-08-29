import { create } from "zustand"

export type ModalType = "existingEmailVerify" | "updateEmail" | "passwordExist" | "noPassword"

type ModalStore = {
    type: ModalType | null
    email: string
    isOpen: boolean
    onOpen: (type: ModalType, email?: string) => void
    onClose: () => void
}

export const useModal = create<ModalStore>((set) => ({
    type: null,
    email: "",
    isOpen: false,
    onOpen: (type, email= "") => set({ isOpen: true, type, email }),
    onClose: () => set({ isOpen: false, type: null, email: ""})
}))

type BlurStore = {
    isBlur: boolean
    onToggle: () => void
    removeBlur: () => void
}

export const useBlurModal = create<BlurStore>((set) => ({
    isBlur: false,
    onToggle: () => set((state) => ({ isBlur: !state.isBlur })),
    removeBlur: () => set({ isBlur: false })
}))