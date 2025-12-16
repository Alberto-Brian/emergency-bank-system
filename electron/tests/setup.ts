import { beforeEach, afterEach } from 'vitest'
import { initTestDatabase, cleanDatabase } from 'electron/helpers/deHelpers'

beforeEach(async () => {
  await initTestDatabase()
})

afterEach(async () => {
  await cleanDatabase()
})