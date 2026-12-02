import type { Props as UFormProps, Emits as UFormEmits, Slots as UFormSlots } from './UForm.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    UForm?: UiloComponentDefault<UFormProps, UFormEmits, UFormSlots>;
  }
}
