import * as DialogPrimitive from '@radix-ui/react-dialog'
import { DialogContent } from './Dialog'

/**
 * Compound dialog. Usage:
 *   <Dialog.Root>
 *     <Dialog.Trigger asChild><Button>Open</Button></Dialog.Trigger>
 *     <Dialog.Content title="…">…</Dialog.Content>
 *   </Dialog.Root>
 */
export const Dialog = {
  Root: DialogPrimitive.Root,
  Trigger: DialogPrimitive.Trigger,
  Close: DialogPrimitive.Close,
  Content: DialogContent,
}

export type { DialogContentProps } from './Dialog'
