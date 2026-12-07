import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const DATA_DIR = resolve(here, '../../data')

/**
 * A tiny JSON-file store.
 *
 * Progress is the only mutable data in this service, and there is very little
 * of it, so a file keeps the setup to zero. The interface is deliberately
 * narrow — swapping in SQLite or Postgres later means replacing this file.
 */
export class JsonStore<T> {
  private cache: T | null = null
  private writing: Promise<void> = Promise.resolve()

  constructor(
    private readonly fileName: string,
    private readonly fallback: () => T,
  ) {}

  private get path(): string {
    return resolve(DATA_DIR, this.fileName)
  }

  async read(): Promise<T> {
    if (this.cache) return this.cache
    try {
      const raw = await readFile(this.path, 'utf8')
      this.cache = JSON.parse(raw) as T
    } catch {
      this.cache = this.fallback()
    }
    return this.cache
  }

  async write(value: T): Promise<void> {
    this.cache = value
    // Serialise writes so two quick requests cannot interleave.
    this.writing = this.writing.then(async () => {
      await mkdir(DATA_DIR, { recursive: true })
      await writeFile(this.path, JSON.stringify(value, null, 2), 'utf8')
    })
    await this.writing
  }

  async update(mutate: (current: T) => T): Promise<T> {
    const next = mutate(await this.read())
    await this.write(next)
    return next
  }
}
