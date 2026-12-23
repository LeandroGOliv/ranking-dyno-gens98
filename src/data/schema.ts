import { z } from 'zod'

const slugSchema = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'id deve ser um slug, ex. gol-gti')

const nameSchema = z
  .string()
  .regex(/^\S(.*\S)?$/, 'nome não pode ser vazio nem ter espaços nas pontas')

const youtubeUrlSchema = z.url({
  protocol: /^https$/,
  hostname: /^((www|m)\.)?youtube\.com$|^youtu\.be$/,
  error: 'videoUrl deve ser um link https do YouTube',
})

/** Reports every item whose id already appeared earlier in the list. */
function checkUniqueIds(ctx: z.core.ParsePayload<{ id: string }[]>) {
  const seen = new Set<string>()
  ctx.value.forEach(({ id }, index) => {
    if (seen.has(id)) {
      ctx.issues.push({
        code: 'custom',
        message: `id repetido: ${id}`,
        path: [index, 'id'],
        input: id,
      })
    }
    seen.add(id)
  })
}

export const categoryIdSchema = z.enum(['TDA', 'TDT', 'TTA', 'TTT'])
export type CategoryId = z.infer<typeof categoryIdSchema>

/** Positive number with at most 2 decimal places, as measured by the dyno. */
function measurementSchema(field: string) {
  return z
    .number()
    .positive(`${field} deve ser maior que zero`)
    .refine(
      (value) => Math.round(value * 100) / 100 === value,
      `${field} deve ter no máximo 2 casas decimais`,
    )
}

export const carSchema = z.object({
  id: slugSchema,
  name: nameSchema,
  category: categoryIdSchema,
  whp: measurementSchema('whp'),
  /** In kgf.m. */
  torque: measurementSchema('torque').optional(),
  instagram: z
    .string()
    .regex(/^[A-Za-z0-9._]{1,30}$/, 'instagram deve ser só o usuário, sem @ e sem URL')
    .optional(),
  videoUrl: youtubeUrlSchema.optional(),
})
export type Car = z.infer<typeof carSchema>

export const carsSchema = z.array(carSchema).check(checkUniqueIds)

export const sponsorSchema = z.object({
  id: slugSchema,
  name: nameSchema,
  logo: z.string().min(1, 'logo é obrigatório'),
  url: z.url({ protocol: /^https?$/, error: 'url deve ser um link http(s)' }),
  handle: z.string().min(1).optional(),
})
export type Sponsor = z.infer<typeof sponsorSchema>

export const sponsorsSchema = z.array(sponsorSchema).check(checkUniqueIds)
