---
layout: post
title: "apt-get install mysql-server-5.6"
date: 2014-06-17 12:00:00
genres: [computers]
blurb: "An enormous scare, courtesy of a time field."
---

The, careless, mistake of upgrading to mysql 5.6 in development while 5.5 was still running in production caused an enormous scare today, when a migration blew up and quite a lot of important data suddenly disappeared from our live database.

Postmortem, the cause turned out to be that time fields have [changed significantly between versions](https://web.archive.org/web/20140621103701/http://dev.mysql.com/doc/refman/5.6/en/upgrading-from-previous-series.html) and my migration was dependent on the new implementation.

In a nutshell, in mysql 5.6 a time may be converted into a datetime without losing any data. The current date is simply concatenated with the time data like so:

~~~
mysql> create table test_time (t_field time);
Query OK, 0 rows affected (0.00 sec)

mysql> insert into test_time values ("12:30:00");
Query OK, 1 row affected (0.00 sec)

mysql> alter table test_time modify t_field datetime;
Query OK, 1 row affected, 1 warning (0.01 sec)
Records: 1  Duplicates: 0  Warnings: 1

mysql> select * from test_time;
+---------------------+
| t_field             |
+---------------------+
| 2014-06-17 12:30:00 |
+---------------------+
1 row in set (0.00 sec)
~~~

While the same operation in mysql version 5.5 produces:

~~~
mysql> insert into test_time values ("12:30:00");
Query OK, 1 row affected (0.00 sec)

mysql> alter table test_time modify t_field datetime;
Query OK, 1 row affected, 1 warning (0.01 sec)
Records: 1  Duplicates: 0  Warnings: 1

mysql> select * from test_time;
+---------------------+
| t_field             |
+---------------------+
| 0000-00-00 00:00:00 |
+---------------------+
1 row in set (0.00 sec)
~~~

Which, to add further confusion, will show up as NoneType in Python based ORM's. Dios mio. Lesson learned, I'll be more vigilant about [keeping my development vms isolated and disposable going forward](https://www.vagrantup.com/).
