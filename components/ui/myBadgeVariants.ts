import { cva, VariantProps } from 'class-variance-authority';

export const myBadgeVariants = cva(
    // base style
    'rounded p-2',
    {
        variants: {
            variant: {
                success: 'bg-green-500 text-white',
                warning: 'bg-yellow-500 text-black',
                error: 'bg-red-500 text-white'
            },
            size: {
                sm: 'text-sm',
                md: 'text-base',
                lg: 'text-lg',
            }
        },
        defaultVariants: {
            variant: 'success',
            size: 'md',
        }
    }
)

export type MyBadgeVariantProps = VariantProps<typeof myBadgeVariants>