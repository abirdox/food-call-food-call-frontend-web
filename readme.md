To run `.sql` migration files from your **web app project folder** in Supabase, you have a few options depending on your setup. Here's the **cleanest and most common way** using the **Supabase CLI**.

---

## ✅ Option 1: Run `.sql` migration using Supabase CLI

### 1. **Install Supabase CLI (if not already)**

```bash
npm install -g supabase
```

---

### 2. **Initialize Supabase project (if not yet initialized)**

If you haven’t done this in your repo:

```bash
supabase init
```

This creates a `/supabase` folder with config.

---

### 3. **Place your `.sql` file inside `/supabase/migrations` folder**

If your file is outside, you can move it:

```bash
mv your_migration_file.sql supabase/migrations/
```

---

### 4. **Start the Supabase local development environment (optional)**

If you're running locally:

```bash
supabase start
```

This spins up a local Supabase instance with PostgreSQL.

---

### 5. **Run migrations**

To apply the `.sql` migrations (either to local or remote):

#### ✅ Local DB (Dev):

```bash
supabase db reset
```

> ⚠️ Warning: This **drops all data** and re-applies all migrations.

#### ✅ To Remote Supabase Project:

```bash
supabase db push --project-ref your-project-ref
```

You can get your `project-ref` from your Supabase dashboard URL:

```
https://app.supabase.com/project/your-project-ref
```

If you haven’t logged in yet:

```bash
supabase login
```

---

## ✅ Option 2: Run `.sql` directly using psql

If you have `psql` (PostgreSQL CLI) installed and access to the DB connection string:

```bash
psql <your_connection_string> -f path/to/your_migration.sql
```

You can find your **Supabase DB connection string** in:

> Supabase Dashboard → Project → Settings → Database → Connection info

---

## Let me know:

* Do you want to run this **locally** or apply it to your **hosted Supabase project**?
* Do you already have a `supabase` folder with migrations?

I can tailor the steps accordingly.











To export the **full SQL schema and data** of a **Supabase project**, you can use the **Supabase CLI** or **pg\_dump** (since Supabase uses PostgreSQL). Here's how you can do both:

---

## ✅ **Method 1: Using Supabase CLI**

> **Best for schema, roles, functions, and data export.**

### 📦 Step-by-step:

1. **Install Supabase CLI** if you haven’t already:

   ```bash
   npm install -g supabase
   ```

2. **Login to Supabase:**

   ```bash
   supabase login
   ```

3. **Link to your project:**

   ```bash
   supabase link --project-ref your-project-ref
   ```

   > Replace `your-project-ref` (found in your Supabase dashboard URL).

4. **Export the full SQL (schema + data):**

   ```bash
   supabase db dump --data-only       # For data only
   supabase db dump --schema-only     # For schema only
   supabase db dump > schema-data.sql # For both schema + data
   ```

   This will create a `dump.sql` file.

---

## ✅ **Method 2: Using `pg_dump`**

> Use this if you want **more control**, e.g., dump specific schemas or tables.

### 📦 Step-by-step:

1. Get your **DB connection string**:

   * Go to Supabase Project → **Settings** → **Database** → **Connection string** (usually in the format `postgresql://user:pass@host:port/dbname`)

2. Run `pg_dump`:

   ```bash
   pg_dump "postgresql://user:pass@host:port/dbname" -f full_export.sql
   ```

   Options you might use:

   * `-s` for schema-only
   * `-a` for data-only
   * `--no-owner --no-privileges` to avoid ownership issues
   * `--clean` to include drop statements

   Example:

   ```bash
   pg_dump -Fc --no-owner --no-privileges "postgresql://user:pass@host:port/dbname" > export.dump
   ```

---

## 🔄 Restore the Dump (Optional)

If you later want to **import** it somewhere:

```bash
psql "postgresql://user:pass@host:port/dbname" < full_export.sql
```

Or for custom format:

```bash
pg_restore -d yourdb export.dump
```

---

Let me know if you want the export to include **only specific tables**, or if you're using **Supabase Studio and prefer a web UI solution**.

