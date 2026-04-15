CREATE TABLE "admins" (
	"id" serial PRIMARY KEY NOT NULL,
	"username" varchar(225) NOT NULL,
	"password" varchar(225) NOT NULL,
	CONSTRAINT "admins_username_unique" UNIQUE("username")
);
--> statement-breakpoint
CREATE TABLE "santri" (
	"id" serial PRIMARY KEY NOT NULL,
	"nis" varchar(225) NOT NULL,
	"nama" varchar(225) NOT NULL,
	"gender" varchar(25) NOT NULL,
	"wali" varchar(225) NOT NULL
);
