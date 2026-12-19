---
title: "Linux命令-1"
description: "Linux基础命令"
slug: "linux-notes-1"
date: 2026-12-15
categories:
  - Linux
tags:
  - Linux
image: "cover.webp"
---



### man命令

格式：

```shell
man 命令名
```

<mark>得到该命令的操作指南</mark>

<mark>输入 q 可以退出指南</mark>

例如：

```shell
elaina@LAPTOP-KISE8VTT:~/learn_linux$ man ls


LS(1)                                           General Commands Manual                                           LS(1)

NAME
       ls - List directory contents.  Ignore files and directories starting with a '.' by default

SYNOPSIS
       ls  [--help]  [--format]  [-C ] [-l|--long] [-x ] [-T|--tabsize] [-m ] [--zero] [-D|--dired] [--hyperlink] [-1 ]
       [-o  ]  [-g  ]   [-n|--numeric-uid-gid]   [--quoting-style]   [-N|--literal]   [-b|--escape]   [-Q|--quote-name]
       [-q|--hide-control-chars]  [--show-control-chars] [--time] [-c ] [-u ] [--hide] [-I|--ignore] [-B|--ignore-back‐
       ups] [--sort] [-S ] [-t ] [-v ]  [-X  ]  [-U  ]  [-L|--dereference]  [--dereference-command-line-symlink-to-dir]
       [-H|--dereference-command-line]  [-G|--no-group]  [--author] [-a|--all] [-A|--almost-all] [-f ] [-d|--directory]
       [-h|--human-readable]  [-k|--kibibytes]  [--si]  [--block-size]  [-i|--inode]  [-r|--reverse]   [-R|--recursive]
       [-w|--width]  [-s|--size]  [--color]  [--indicator-style]  [-F|--classify]  [--file-type]  [-p  ] [--time-style]
       [--full-time] [-Z|--context] [--group-directories-first] [-V|--version] [paths]

DESCRIPTION
       List directory contents.  Ignore files and directories starting with a '.' by default

OPTIONS
       --help Print help information.

       --format
……
```





### ls命令

ls(list)命令的作用是以平铺形式展示文件夹目录下的内容，列出文件夹目录的内容

格式：

```shell
ls [-a -l -h] [Linux路径]
```

例如：

```shell
elaina@LAPTOP-KISE8VTT:~/learn_linux$ ls
first.txt  test.txt

elaina@LAPTOP-KISE8VTT:~/learn_linux$ ls -l
total 8
-rw-r--r-- 1 elaina elaina 21 Jul 27 11:22 first.txt
-rw-r--r-- 1 elaina elaina 21 Jul 27 11:23 test.txt
```



### ls命令可选项

| 可选项 | 含义                                                         |
| ------ | ------------------------------------------------------------ |
| `-a`   | all，显示所有文件(包括隐藏文件(以.开头))                     |
| `-l`   | <mark>long format，显示文件和目录的详细信息</mark>           |
| `-i`   | <mark>显示inode号 (索引节点号)</mark>                        |
| -h     | human readable，不能单独使用，<mark>必须和-l搭配使用</mark><br>将-l显示的文件大小自动转换成K：KB、M：MB、G：GB |
| -t     | time，按`修改时间`排序，最新的在上面                         |
| -r     | reverse，和-t搭配使用，最早的文件在上面                      |
| -S     | size，按`文件大小`排序，大文件在上面                         |

-a，例如：

```shell
#ls -a
elaina@LAPTOP-KISE8VTT:~/learn_linux$ ls -a
.  ..  first.txt  test.txt

elaina@LAPTOP-KISE8VTT:~$ ls -a
.              .motd_shown                                 SWPUCTF_2025_shit                       glibc-all-in-one
..             .profile                                    SWPUCTF_2025_shit.py                    learn_c
.bash_history  .viminfo                                    SWPUCTF_2025_shit:Zone.Identifier       learn_linux
.bash_logout   LibcSearcher                                b01lers_2020_jumpdrive                  pwndbg
.bashrc        MoeCTF_2022_int_overflow                    b01lers_2020_jumpdrive:Zone.Identifier  test.txt
.cache         MoeCTF_2022_int_overflow:Zone.Identifier    code                                    write
.config        NSSRound_21_fmt_checkin                     exp.py                                  write:Zone.Identifier
.gdb_history   SDCTF_2022_secureHoroscope                  flag                                    write_exp.py
.gdbinit       SDCTF_2022_secureHoroscope.py               flag.txt
.local         SDCTF_2022_secureHoroscope:Zone.Identifier  fmt_checkin:Zone.Identifier
```

`.`是当前工作目录，`..`是上一目录

`.bash_history`、`.cache`等文件是隐藏文件

-l，例如：

```shell
elaina@LAPTOP-KISE8VTT:~/learn_linux$ ls -l
total 8
-rw-r--r-- 1 elaina elaina 21 Jul 27 11:22 first.txt
-rw-r--r-- 1 elaina elaina 21 Jul 27 11:23 test.txt

elaina@LAPTOP-KISE8VTT:~$ ls -l
total 160
drwxr-xr-x  5 elaina elaina  4096 Jun 24 09:18 LibcSearcher
-rwxr-xr-x  1 elaina elaina  6400 Jul 23 14:54 MoeCTF_2022_int_overflow
-rw-r--r--  1 elaina elaina    55 Jul 23 14:54 MoeCTF_2022_int_overflow:Zone.Identifier
-rwxr-xr-x  1 elaina elaina 19584 Jun 30 10:39 NSSRound_21_fmt_checkin
-rwxr-xr-x  1 elaina elaina 11424 Jul 14 20:55 SDCTF_2022_secureHoroscope
-rw-r--r--  1 elaina elaina   788 Jul 14 21:42 SDCTF_2022_secureHoroscope.py
-rw-r--r--  1 elaina elaina   193 Jul 14 20:55 SDCTF_2022_secureHoroscope:Zone.Identifier
-rwxr-xr-x  1 elaina elaina 16104 Jun 26 16:57 SWPUCTF_2025_shit
-rw-r--r--  1 elaina elaina  1847 Jun 26 20:26 SWPUCTF_2025_shit.py
-rw-r--r--  1 elaina elaina    71 Jun 26 16:57 SWPUCTF_2025_shit:Zone.Identifier
-rwxr-xr-x  1 elaina elaina  8664 Jun 25 13:26 b01lers_2020_jumpdrive
-rw-r--r--  1 elaina elaina   187 Jun 25 13:26 b01lers_2020_jumpdrive:Zone.Identifier
drwxr-xr-x  2 elaina elaina  4096 Jul 21 20:59 code
-rw-r--r--  1 elaina elaina   558 Jul 23 16:46 exp.py
-rw-r--r--  1 elaina elaina    31 Jun 24 09:40 flag
-rwxr-xr-x  1 elaina elaina    31 Jun 24 09:40 flag.txt
-rw-r--r--  1 elaina elaina    63 Jun 30 10:39 fmt_checkin:Zone.Identifier
drwxr-xr-x  8 elaina elaina  4096 Jun 24 09:20 glibc-all-in-one
drwxr-xr-x  2 elaina elaina  4096 Jul 26 19:43 learn_c
drwxr-xr-x  2 elaina elaina  4096 Jul 27 11:22 learn_linux
drwxrwxr-x 15 elaina elaina  4096 Jun 29 19:54 pwndbg
-rw-r--r--  1 elaina elaina    15 May 18 15:39 test.txt
-rwxr-xr-x  1 elaina elaina 16280 Jun 14 08:03 write
-rw-r--r--  1 elaina elaina   140 Jun 14 08:03 write:Zone.Identifier
-rw-r--r--  1 elaina elaina   205 Jul 23 16:28 write_exp.py

#也可以查看单个文件的信息
elaina@LAPTOP-KISE8VTT:~/learn_linux$ ls -l first.txt
-rw-r--r-- 1 elaina elaina 46 Jul 27 18:26 first.txt
```

一共有9个字段：

(1) 第一个字段：文件类型+权限，共10个字符

- 第一位：文件类型
  - `-`：普通文件
  - `d`：目录(文件夹)
  - `l`：软链接(link)
  - `c`：字符设备
  - `b`：块设备
- 第2~4位：所有者权限(u)
- 第5~7位：所属组权限(g)
- 第8~10位：其他用户权限(o)

其中：

- `r`：可读(read)
- `w`：可写(write)
- `x`：可执行(execute)
- `-`：无权限



(2) 第二个字段：硬链接数量

- 表示这个文件有几个硬链接。 普通文件一般是 1，目录一般是 2 起步。



(3) 第三个字段：文件所有者

- 表示这个文件属于哪个用户



(4) 第四个字段：文件所属组

- 表示这个文件属于哪个用户组。



(5) 第五个字段：文件大小

- 默认单位：字节(Byte)
- 如果是-l-h，则会自动转换成K、M、G，无单位就是B



(6) 第六到第八个字段：修改日期

- 表示文件最后一次修改的时间
- 格式：月 日 时:分



(7) 第九个字段：文件名

如：

```shell
文件类型+权限  硬链接数量   文件所有者   文件所有组  文件大小   修改日期          文件名
-rwxr-xr-x    1           elaina     elaina     6400    Jul 23 14:54  MoeCTF_2022_int_overflow
```

-i，例如：

```shell
elaina@LAPTOP-KISE8VTT:~/learn_linux$ ls -i test.txt
5530 test.txt

elaina@LAPTOP-KISE8VTT:~/learn_linux$ ls -ila
total 140
  6680 drwxr-xr-x  4 elaina elaina  4096 Aug 20 15:41 .
    19 drwxr-x--- 16 elaina elaina  4096 Aug 24 22:08 ..
  2599 -rw-------  1 elaina elaina   402 Aug 14 11:37 .gdb_history
  2621 -rwxr-xr-x  1 elaina elaina 15960 Aug 12 12:27 and_1
  3537 -rw-r--r--  1 elaina elaina   118 Aug 12 12:27 and_1.c
  3839 -rwxr-xr-x  1 elaina elaina 15960 Aug 12 17:49 btou
  4507 -r--rw-r--  1 elaina elaina   144 Aug 12 17:49 btou.c
153351 lrwxrwxrwx  1 elaina elaina     4 Aug 20 15:41 dir_link -> test
 14810 -rw-r--r--  1 elaina elaina     0 Aug  9 18:07 eighth.txt
 15107 -rw-r--r--  1 elaina elaina   137 Aug  9 15:49 fifth.txt
153252 lrwxrwxrwx  1 elaina elaina     9 Aug 20 15:39 first -> first.txt
  1643 -rwxrwxrwx  1 elaina elaina    86 Aug 10 18:28 first.txt
  1642 -rw-r--r--  1 elaina elaina    39 Aug  9 18:23 hello.txt
  2301 -rwxr-xr-x  1 elaina elaina 19112 Aug 12 11:36 little_endian
  2593 -rw-r--r--  1 elaina elaina   332 Aug 12 11:35 little_endian.c
  3892 -rw-r--r--  1 elaina elaina   159 Aug  9 14:53 ls.txt
  7389 -rw-r--r--  1 elaina elaina    46 Aug  7 11:12 second.txt
 14775 -rw-r--r--  1 elaina elaina    43 Aug  9 16:28 seventh.txt
 14819 -rw-r--r--  1 elaina elaina   144 Aug  9 16:48 sixth.txt
  5553 -rw-r--r--  1 elaina elaina    18 Aug  9 18:29 string.txt
 14957 drwxr--r--  2 elaina elaina  4096 Aug  8 16:43 test
  5530 -rwx--x---  1 elaina elaina   464 Aug  7 12:23 test.txt
  1630 drwxr-xr-x  3 elaina elaina  4096 Jul 27 20:52 test_1
  3765 -rw-r--r--  1 elaina elaina    36 Aug  8 17:01 test_2.txt
 14795 -rw-r--r--  1 elaina elaina    20 Aug  8 17:01 test_3.txt
  1543 -rw-r--r--  1 elaina elaina    46 Aug  7 11:16 third.txt
 15108 -rw-r--r--  1 elaina elaina   606 Aug 10 19:36 use_nano.txt
  5531 -rw-r--r--  1 elaina elaina    59 Aug 10 18:38 use_vim.txt
```

-l -h(或者-lh)，例如：

```shell
elaina@LAPTOP-KISE8VTT:~/learn_linux$ ls -h			#单独使用无效果
first.txt  test.txt

elaina@LAPTOP-KISE8VTT:~$ ls -l -h
total 160K
drwxr-xr-x  5 elaina elaina 4.0K Jun 24 09:18 LibcSearcher
-rwxr-xr-x  1 elaina elaina 6.3K Jul 23 14:54 MoeCTF_2022_int_overflow
-rw-r--r--  1 elaina elaina   55 Jul 23 14:54 MoeCTF_2022_int_overflow:Zone.Identifier
-rwxr-xr-x  1 elaina elaina  20K Jun 30 10:39 NSSRound_21_fmt_checkin
-rwxr-xr-x  1 elaina elaina  12K Jul 14 20:55 SDCTF_2022_secureHoroscope
-rw-r--r--  1 elaina elaina  788 Jul 14 21:42 SDCTF_2022_secureHoroscope.py
-rw-r--r--  1 elaina elaina  193 Jul 14 20:55 SDCTF_2022_secureHoroscope:Zone.Identifier
-rwxr-xr-x  1 elaina elaina  16K Jun 26 16:57 SWPUCTF_2025_shit
-rw-r--r--  1 elaina elaina 1.9K Jun 26 20:26 SWPUCTF_2025_shit.py
-rw-r--r--  1 elaina elaina   71 Jun 26 16:57 SWPUCTF_2025_shit:Zone.Identifier
-rwxr-xr-x  1 elaina elaina 8.5K Jun 25 13:26 b01lers_2020_jumpdrive
-rw-r--r--  1 elaina elaina  187 Jun 25 13:26 b01lers_2020_jumpdrive:Zone.Identifier
drwxr-xr-x  2 elaina elaina 4.0K Jul 21 20:59 code
-rw-r--r--  1 elaina elaina  558 Jul 23 16:46 exp.py
-rw-r--r--  1 elaina elaina   31 Jun 24 09:40 flag
-rwxr-xr-x  1 elaina elaina   31 Jun 24 09:40 flag.txt
-rw-r--r--  1 elaina elaina   63 Jun 30 10:39 fmt_checkin:Zone.Identifier
drwxr-xr-x  8 elaina elaina 4.0K Jun 24 09:20 glibc-all-in-one
drwxr-xr-x  2 elaina elaina 4.0K Jul 26 19:43 learn_c
drwxr-xr-x  2 elaina elaina 4.0K Jul 27 11:22 learn_linux
drwxrwxr-x 15 elaina elaina 4.0K Jun 29 19:54 pwndbg
-rw-r--r--  1 elaina elaina   15 May 18 15:39 test.txt
-rwxr-xr-x  1 elaina elaina  16K Jun 14 08:03 write
-rw-r--r--  1 elaina elaina  140 Jun 14 08:03 write:Zone.Identifier
-rw-r--r--  1 elaina elaina  205 Jul 23 16:28 write_exp.py
```

可以看到文件大小自动转化成KB、MB、GB

其他可选项-t, -r, -S，例如：

```shell
elaina@LAPTOP-KISE8VTT:~$ ls -t -lh
total 160K
drwxr-xr-x  2 elaina elaina 4.0K Jul 27 11:22 learn_linux
drwxr-xr-x  2 elaina elaina 4.0K Jul 26 19:43 learn_c
-rw-r--r--  1 elaina elaina  558 Jul 23 16:46 exp.py
-rw-r--r--  1 elaina elaina  205 Jul 23 16:28 write_exp.py
-rw-r--r--  1 elaina elaina   55 Jul 23 14:54 MoeCTF_2022_int_overflow:Zone.Identifier
-rwxr-xr-x  1 elaina elaina 6.3K Jul 23 14:54 MoeCTF_2022_int_overflow
drwxr-xr-x  2 elaina elaina 4.0K Jul 21 20:59 code
-rw-r--r--  1 elaina elaina  788 Jul 14 21:42 SDCTF_2022_secureHoroscope.py
-rwxr-xr-x  1 elaina elaina  12K Jul 14 20:55 SDCTF_2022_secureHoroscope
-rw-r--r--  1 elaina elaina  193 Jul 14 20:55 SDCTF_2022_secureHoroscope:Zone.Identifier
-rwxr-xr-x  1 elaina elaina  20K Jun 30 10:39 NSSRound_21_fmt_checkin
-rw-r--r--  1 elaina elaina   63 Jun 30 10:39 fmt_checkin:Zone.Identifier
drwxrwxr-x 15 elaina elaina 4.0K Jun 29 19:54 pwndbg
-rw-r--r--  1 elaina elaina 1.9K Jun 26 20:26 SWPUCTF_2025_shit.py
-rwxr-xr-x  1 elaina elaina  16K Jun 26 16:57 SWPUCTF_2025_shit
-rw-r--r--  1 elaina elaina   71 Jun 26 16:57 SWPUCTF_2025_shit:Zone.Identifier
-rwxr-xr-x  1 elaina elaina 8.5K Jun 25 13:26 b01lers_2020_jumpdrive
-rw-r--r--  1 elaina elaina  187 Jun 25 13:26 b01lers_2020_jumpdrive:Zone.Identifier
-rwxr-xr-x  1 elaina elaina   31 Jun 24 09:40 flag.txt
-rw-r--r--  1 elaina elaina   31 Jun 24 09:40 flag
drwxr-xr-x  8 elaina elaina 4.0K Jun 24 09:20 glibc-all-in-one
drwxr-xr-x  5 elaina elaina 4.0K Jun 24 09:18 LibcSearcher
-rw-r--r--  1 elaina elaina  140 Jun 14 08:03 write:Zone.Identifier
-rwxr-xr-x  1 elaina elaina  16K Jun 14 08:03 write
-rw-r--r--  1 elaina elaina   15 May 18 15:39 test.txt

elaina@LAPTOP-KISE8VTT:~$ ls -S -lh
total 160K
-rwxr-xr-x  1 elaina elaina  20K Jun 30 10:39 NSSRound_21_fmt_checkin
-rwxr-xr-x  1 elaina elaina  16K Jun 14 08:03 write
-rwxr-xr-x  1 elaina elaina  16K Jun 26 16:57 SWPUCTF_2025_shit
-rwxr-xr-x  1 elaina elaina  12K Jul 14 20:55 SDCTF_2022_secureHoroscope
-rwxr-xr-x  1 elaina elaina 8.5K Jun 25 13:26 b01lers_2020_jumpdrive
-rwxr-xr-x  1 elaina elaina 6.3K Jul 23 14:54 MoeCTF_2022_int_overflow
drwxr-xr-x  2 elaina elaina 4.0K Jul 21 20:59 code
drwxr-xr-x  2 elaina elaina 4.0K Jul 26 19:43 learn_c
drwxrwxr-x 15 elaina elaina 4.0K Jun 29 19:54 pwndbg
drwxr-xr-x  8 elaina elaina 4.0K Jun 24 09:20 glibc-all-in-one
drwxr-xr-x  2 elaina elaina 4.0K Jul 27 11:22 learn_linux
drwxr-xr-x  5 elaina elaina 4.0K Jun 24 09:18 LibcSearcher
-rw-r--r--  1 elaina elaina 1.9K Jun 26 20:26 SWPUCTF_2025_shit.py
-rw-r--r--  1 elaina elaina  788 Jul 14 21:42 SDCTF_2022_secureHoroscope.py
-rw-r--r--  1 elaina elaina  558 Jul 23 16:46 exp.py
-rw-r--r--  1 elaina elaina  205 Jul 23 16:28 write_exp.py
-rw-r--r--  1 elaina elaina  193 Jul 14 20:55 SDCTF_2022_secureHoroscope:Zone.Identifier
-rw-r--r--  1 elaina elaina  187 Jun 25 13:26 b01lers_2020_jumpdrive:Zone.Identifier
-rw-r--r--  1 elaina elaina  140 Jun 14 08:03 write:Zone.Identifier
-rw-r--r--  1 elaina elaina   71 Jun 26 16:57 SWPUCTF_2025_shit:Zone.Identifier
-rw-r--r--  1 elaina elaina   63 Jun 30 10:39 fmt_checkin:Zone.Identifier
-rw-r--r--  1 elaina elaina   55 Jul 23 14:54 MoeCTF_2022_int_overflow:Zone.Identifier
-rw-r--r--  1 elaina elaina   31 Jun 24 09:40 flag
-rwxr-xr-x  1 elaina elaina   31 Jun 24 09:40 flag.txt
-rw-r--r--  1 elaina elaina   15 May 18 15:39 test.txt
```



### ls命令的路径参数

`[Linux路径]`可以是绝对路径或者相对路径，也可以是多个路径

如ls /：列出根目录的内容

ls ..：列出上一目录的内容

例如：

```shell
elaina@LAPTOP-KISE8VTT:~$ ls /
bin  boot  dev  etc  home  init  lib  lib64  lost+found  media  mnt  opt  proc  root  run  sbin  snap  srv  sys  tmp  usr  var

elaina@LAPTOP-KISE8VTT:~$ ls -lh /
total 2.8M
lrwxrwxrwx   1 root root    7 Apr 20 16:46 bin -> usr/bin
drwxr-xr-x   2 root root 4.0K Apr 20 16:46 boot
drwxr-xr-x  15 root root 3.8K Jul 27 10:42 dev
drwxr-xr-x  94 root root 4.0K Jul 27 10:42 etc
drwxr-xr-x   3 root root 4.0K May 18 12:58 home
-rwxr-xr-x   1 root root 2.8M Jul 24 08:46 init
lrwxrwxrwx   1 root root    7 Apr 20 16:46 lib -> usr/lib
lrwxrwxrwx   1 root root    9 Apr 20 16:46 lib64 -> usr/lib64
drwx------   2 root root  16K May 18 12:58 lost+found
drwxr-xr-x   2 root root 4.0K Apr 21 02:05 media
drwxr-xr-x   6 root root 4.0K May 18 12:58 mnt
drwxr-xr-x   2 root root 4.0K Apr 21 02:05 opt
dr-xr-xr-x 296 root root    0 Jul 27 10:42 proc
drwx------   5 root root 4.0K Jun 24 09:15 root
drwxr-xr-x  24 root root  640 Jul 27 12:49 run
lrwxrwxrwx   1 root root    8 Apr 20 16:46 sbin -> usr/sbin
drwxr-xr-x   2 root root 4.0K May 18 12:58 snap
drwxr-xr-x   2 root root 4.0K Apr 21 02:05 srv
dr-xr-xr-x  13 root root    0 Jul 27 16:25 sys
drwxrwxrwt   8 root root  160 Jul 27 17:26 tmp
drwxr-xr-x  12 root root 4.0K Apr 21 02:05 usr
drwxr-xr-x  13 root root 4.0K May 18 12:58 var

elaina@LAPTOP-KISE8VTT:~$ ls -lh learn_linux				#或者ls -lh ./learn_linux
total 8.0K
-rw-r--r-- 1 elaina elaina 21 Jul 27 11:22 first.txt
-rw-r--r-- 1 elaina elaina 21 Jul 27 11:23 test.txt

elaina@LAPTOP-KISE8VTT:~/learn_linux$ ls ..
LibcSearcher                                SWPUCTF_2025_shit:Zone.Identifier       learn_c
MoeCTF_2022_int_overflow                    b01lers_2020_jumpdrive                  learn_linux
MoeCTF_2022_int_overflow:Zone.Identifier    b01lers_2020_jumpdrive:Zone.Identifier  pwndbg
NSSRound_21_fmt_checkin                     code                                    test.txt
SDCTF_2022_secureHoroscope                  exp.py                                  write
SDCTF_2022_secureHoroscope.py               flag                                    write:Zone.Identifier
SDCTF_2022_secureHoroscope:Zone.Identifier  flag.txt                                write_exp.py
SWPUCTF_2025_shit                           fmt_checkin:Zone.Identifier
SWPUCTF_2025_shit.py                        glibc-all-in-one

elaina@LAPTOP-KISE8VTT:~/learn_linux$ ls -lh /home/elaina/learn_c
total 100K
-rwxr-xr-x 1 elaina elaina 16K Jul 23 18:03 first
-rw-r--r-- 1 elaina elaina  77 Jul 23 18:03 first.c
-rwxr-xr-x 1 elaina elaina 16K Jul 24 08:57 float
-rw-r--r-- 1 elaina elaina 252 Jul 24 08:56 float.c
-rwxr-xr-x 1 elaina elaina 16K Jul 24 08:47 limits
-rw-r--r-- 1 elaina elaina 351 Jul 24 08:53 limits.c
-rwxr-xr-x 1 elaina elaina 16K Jul 26 19:43 printf
-rw-r--r-- 1 elaina elaina 257 Jul 26 19:43 printf.c
-rw-r--r-- 1 elaina elaina   0 Jul 26 19:43 printf.v
-rwxr-xr-x 1 elaina elaina 16K Jul 26 17:01 scanf
-rw-r--r-- 1 elaina elaina 269 Jul 26 17:01 scanf.c

elaina@LAPTOP-KISE8VTT:~$ ls /home/elaina/learn_c /home/elaina/learn_linux		#多个路径
/home/elaina/learn_c:
first  first.c  float  float.c  limits  limits.c  printf  printf.c  printf.v  scanf  scanf.c

/home/elaina/learn_linux:
first.txt  test.txt
```



### cd命令

cd：Chaneg Directory

<mark>作用是切换当前工作目录</mark>

格式：

```shell
cd [Linux路径]
```

没有选项，参数是Linux路径

- 使用参数：切换到参数路径
- 没有参数：切换到用户的家目录/home/用户名

例如：

```shell
elaina@LAPTOP-KISE8VTT:~$ cd /			#切换到根目录
elaina@LAPTOP-KISE8VTT:/$ pwd
/
elaina@LAPTOP-KISE8VTT:/$ ls
bin  boot  dev  etc  home  init  lib  lib64  lost+found  media  mnt  opt  proc  root  run  sbin  snap  srv  sys  tmp  usr  var

elaina@LAPTOP-KISE8VTT:/$ cd /home/elaina/learn_linux
elaina@LAPTOP-KISE8VTT:~/learn_linux$ pwd
/home/elaina/learn_linux

elaina@LAPTOP-KISE8VTT:~/learn_linux$ pwd
/home/elaina/learn_linux
elaina@LAPTOP-KISE8VTT:~/learn_linux$ cd			#切换到家目录
elaina@LAPTOP-KISE8VTT:~$ pwd
/home/elaina
```



### pwd命令

pwd：Print Work Directory

<mark>作用是输出当前工作目录的绝对路径</mark>

格式：

```shell
pwd
```

没有选项和参数

例如：

```shell
elaina@LAPTOP-KISE8VTT:~/learn_linux$ cd /
elaina@LAPTOP-KISE8VTT:/$ pwd
/

elaina@LAPTOP-KISE8VTT:/$ cd ~
elaina@LAPTOP-KISE8VTT:~$ pwd
/home/elaina

elaina@LAPTOP-KISE8VTT:~$ cd learn_linux
elaina@LAPTOP-KISE8VTT:~/learn_linux$ pwd
/home/elaina/learn_linux
```



### mkdir命令

mkdir：Make Directory

<mark>作用：创建新文件夹(目录)</mark>

格式：

```shell
mkdir [-p] Linux路径
```

例如：

```shell
elaina@LAPTOP-KISE8VTT:~/learn_linux$ ls
first.txt  test.txt
elaina@LAPTOP-KISE8VTT:~/learn_linux$ mkdir ./test
elaina@LAPTOP-KISE8VTT:~/learn_linux$ ls
first.txt  test  test.txt
elaina@LAPTOP-KISE8VTT:~/learn_linux$
```

如果创建的新的文件夹的父目录(上层目录)不存在，则会报错：

```shell
elaina@LAPTOP-KISE8VTT:~/learn_linux$ mkdir ./test_1/test_2
mkdir: No such file or directory
```

当前目录下，没有test_1文件夹，所以会报错



### mkdir的可选项-p

加参数后：

```shell
mkdir -p Linux路径
```

<mark>-p的作用：自动补齐不存在的父目录，创建多层嵌套目录</mark>

例如：

```shell
elaina@LAPTOP-KISE8VTT:~/learn_linux$ ls
first.txt  test  test.txt
elaina@LAPTOP-KISE8VTT:~/learn_linux$ mkdir -p ./test_1/test_2
elaina@LAPTOP-KISE8VTT:~/learn_linux$ ls
first.txt  test  test.txt  test_1
elaina@LAPTOP-KISE8VTT:~/learn_linux$ cd ./test_1
elaina@LAPTOP-KISE8VTT:~/learn_linux/test_1$ ls
test_2
```



### touch命令

touch命令的主要用途：

- 创建空文件
- 修改文件的时间戳(访问时间和修改时间)

格式：

```shell
touch Linux路径
```

- 如果文件不存在，则创建新文件
- 如果文件时间已存在，不覆盖原来内容，只更新文件的时间为当前时间

例如：

```shell
#创建新文件(空文件)
elaina@LAPTOP-KISE8VTT:~/learn_linux$ ls
first.txt  test  test.txt  test_1
elaina@LAPTOP-KISE8VTT:~/learn_linux$ touch second.txt
elaina@LAPTOP-KISE8VTT:~/learn_linux$ ls
first.txt  second.txt  test  test.txt  test_1
elaina@LAPTOP-KISE8VTT:~/learn_linux$ cat second.txt

#修改文件的时间戳
elaina@LAPTOP-KISE8VTT:~/learn_linux$ ls -l first.txt
-rw-r--r-- 1 elaina elaina 46 Jul 27 18:26 first.txt			#Jul 27 18:26
elaina@LAPTOP-KISE8VTT:~/learn_linux$ touch first.txt
elaina@LAPTOP-KISE8VTT:~/learn_linux$ ls -l first.txt
-rw-r--r-- 1 elaina elaina 46 Jul 27 20:56 first.txt			#Jul 27 20.56
```



### cat命令

cat：concatenate

<mark>读取文件内容并输出到标准输出(屏幕)</mark>

格式：

```shell
cat [可选项] Linux路径(文件)
```

例如：

```shell
elaina@LAPTOP-KISE8VTT:~/learn_linux$ ls
first.txt  second.txt  test  test.txt  test_1
elaina@LAPTOP-KISE8VTT:~/learn_linux$ cat first.txt
This is a .txt file.
This is the second line.

elaina@LAPTOP-KISE8VTT:~/learn_linux$ cat test.txt
This is a .txt file.

elaina@LAPTOP-KISE8VTT:~/learn_linux$ cat test.txt first.txt		#打开两个文件
This is a .txt file.
This is a .txt file.
This is the second line.

elaina@LAPTOP-KISE8VTT:~/learn_linux$ ls
first.txt  second.txt  test  test.txt  test_1
elaina@LAPTOP-KISE8VTT:~/learn_linux$ cat test_1.txt		#没有该文件，则报错
cat: test_1.txt: No such file or director
```



### cat命令的可选项

| 可选项 | 含义                           |
| ------ | ------------------------------ |
| -n     | number，对所有行编号(包括空行) |
| -b     | number-nonbank，只对非空行编号 |

例如：

```shell
elaina@LAPTOP-KISE8VTT:~/learn_linux$ cat -n first.txt
     1  This is a .txt file.
     2  This is the second line.
     
     
elaina@LAPTOP-KISE8VTT:~/learn_linux$ cat -b first.txt
     1  This is a .txt file.
     2  This is the second line.
```



### more命令

<mark>作用：以分页形式查看文件内容</mark>

格式：

```shell
more [可选项] Linux路径(文件)
```

交互操作键(进入more后可用的按键)

| 按键              | 作用         |
| ----------------- | ------------ |
| 空格、`f`、向下键 | 向下翻一页   |
| `b`或者向上键     | 向上翻一页   |
| =                 | 显示当前行号 |
| 回车              | 向下移动一行 |
| h或者?            | 显示帮助     |
| q                 | 退出more     |

例如：

```shell
elaina@LAPTOP-KISE8VTT:~/learn_linux$ more first.txt
This is a .txt file.
This is the second line.

elaina@LAPTOP-KISE8VTT:~/learn_linux$ more /etc/services
# Network services, Internet style
#
# Updated from https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.xhtml .
#
# New ports will be added on request if they have been officially assigned
# by IANA and used in the real-world or are needed by a debian package.
# If you need a huge list of used numbers please install the nmap package.

tcpmux          1/tcp                           # TCP port service multiplexer
echo            7/tcp
echo            7/udp
discard         9/tcp           sink null
discard         9/udp           sink null
systat          11/tcp          users
daytime         13/tcp
daytime         13/udp
netstat         15/tcp
qotd            17/tcp          quote
chargen         19/tcp          ttytst source
chargen         19/udp          ttytst source
ftp-data        20/tcp
ftp             21/tcp
fsp             21/udp          fspd
ssh             22/tcp                          # SSH Remote Login Protocol
telnet          23/tcp
smtp            25/tcp          mail
time            37/tcp          timserver
time            37/udp          timserver
whois           43/tcp          nicname
--更多--(6%)
```



### more命令的可选项

| 可选项 | ---                                                          |
| ------ | ------------------------------------------------------------ |
| -d     | 在底部显示提示 `[Press space to continue, 'q' to quit.]`<br>即[按空格键继续，“q”键退出。] |
| -num   | 指定每屏显示的行数                                           |
| +num   | 从第 num 行开始显示                                          |

例如：

```shell
elaina@LAPTOP-KISE8VTT:~/learn_linux$ more -d /etc/services
# Network services, Internet style
#
# Updated from https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.xhtml .
#
# New ports will be added on request if they have been officially assigned
# by IANA and used in the real-world or are needed by a debian package.
# If you need a huge list of used numbers please install the nmap package.

tcpmux          1/tcp                           # TCP port service multiplexer
echo            7/tcp
echo            7/udp
discard         9/tcp           sink null
discard         9/udp           sink null
systat          11/tcp          users
daytime         13/tcp
daytime         13/udp
netstat         15/tcp
qotd            17/tcp          quote
chargen         19/tcp          ttytst source
chargen         19/udp          ttytst source
ftp-data        20/tcp
ftp             21/tcp
fsp             21/udp          fspd
ssh             22/tcp                          # SSH Remote Login Protocol
telnet          23/tcp
smtp            25/tcp          mail
time            37/tcp          timserver
time            37/udp          timserver
whois           43/tcp          nicname
--更多--(6%)[按空格键继续，“q”键退出。]
```

```shell
elaina@LAPTOP-KISE8VTT:~/learn_linux$ more -5 /etc/services
# Network services, Internet style
#
# Updated from https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.xhtml .
#
# New ports will be added on request if they have been officially assigned
--更多--(1%)
```



### less命令

<mark>作用：以分页形式打开文件</mark>

<mark>与more最大的不同：less不一次性读取整个文件 ，而是按需加载。打开一个几个G的日志文件， less秒开， more会卡死。</mark>

格式：

```shell
less [可选项] Linux路径(文件)
```

导航操作：

- 滚动

|         按键          |                     作用                     |
| :-------------------: | :------------------------------------------: |
|      空格或者`f`      |              front，向下翻一页               |
|    `Ctrl+B`或者`b`    |               back，向上翻一页               |
|    `Ctrl+D`或者`d`    |               down，向下翻半页               |
|     `Ctrl+U`或者u     |                up，向上翻半页                |
| `↓`、回车、`j`或者`e` |                   向下一行                   |
|    `↑`、`k`或者`y`    |                   向上一行                   |
|          `g`          |                 跳到文件开头                 |
|          `G`          |                 跳到文件末尾                 |
|       `num` `G`       |        跳到第num行，如10G(跳到第10行)        |
|       `num` `%`       | 跳到文件的百分比位置(如10%跳到文件的10%位置) |
|          `q`          |                   退出less                   |



- 搜索

| 按键       | 作用                                                        |
| ---------- | ----------------------------------------------------------- |
| `/pattern` | 向下搜索关键词pattern(含pattern的关键词)                    |
| `?pattern` | 向上搜索关键次pattern(含pattern的关键词)                    |
| `n`        | 跳到下一个匹配                                              |
| `N`        | 跳到上一个匹配                                              |
| `&pattern` | 只显示匹配的行(搜索全局，过滤模式，按&然后回车退出过滤模式) |



- 其他

| 按键    | 作用                                                |
| ------- | --------------------------------------------------- |
| F       | 进入实时跟踪模式（ tail -f ）， Ctrl+C 退出恢复浏览 |
| v       | 用默认编辑器（通常是 vim）打开当前文件              |
| h或者H  | 进入帮助界面，按q退出帮助界面                       |
| !命令   | 执行shell命令                                       |
| :n      | 查看下一个文件(如果打开多个文件)                    |
| :p      | 查看上一个文件(如果打开多个文件)                    |
| `m字母` | 标记当前位置(如ma：标记当前位置为标志a)             |
| `'字母` | 跳回标志(如'a：跳回标志a)                           |



例如：

```shell
elaina@LAPTOP-KISE8VTT:~/learn_linux$ less first.txt

This is a .txt file.
This is the second line.
first.txt (END)
```

```shell
elaina@LAPTOP-KISE8VTT:~/learn_linux$ less /etc/services
# Network services, Internet style
#
# Updated from https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.xhtml .
#
# New ports will be added on request if they have been officially assigned
# by IANA and used in the real-world or are needed by a debian package.
# If you need a huge list of used numbers please install the nmap package.

tcpmux          1/tcp                           # TCP port service multiplexer
echo            7/tcp
echo            7/udp
discard         9/tcp           sink null
discard         9/udp           sink null
systat          11/tcp          users
daytime         13/tcp
daytime         13/udp
netstat         15/tcp
qotd            17/tcp          quote
chargen         19/tcp          ttytst source
chargen         19/udp          ttytst source
ftp-data        20/tcp
ftp             21/tcp
fsp             21/udp          fspd
ssh             22/tcp                          # SSH Remote Login Protocol
telnet          23/tcp
smtp            25/tcp          mail
time            37/tcp          timserver
time            37/udp          timserver
whois           43/tcp          nicname
/etc/services
```



### less命令的可选项

| 可选项    | 作用                      |
| --------- | ------------------------- |
| -N        | 显示行数                  |
| -M        | 更详细的底栏提示          |
| -m        | 显示进度百分比            |
| +num      | 从第num行开始显示         |
| +/pattern | 调至第一个匹配pattern的行 |

例如：

```shell
elaina@LAPTOP-KISE8VTT:~/learn_linux$ less -N test.txt
      1 asdfghjkl
      2 1234567890
      3 qwertyuiop
      4 zxcvbnm
      5 this is a random line
      6 nothing here
      7 just some garbage
      8 test test test
      9 abcdefg
     10 hijklmn
     11 opqrstuv
```



### cp命令

cp：copy (复制)

格式：

```shell
cp [可选项] 源文件/目录 目标文件/目录
```

- 源文件/目录：被复制文件/目录
- 目标文件/目录：复制后得到的文件/目录

<mark>作用：将文件或目录从一个位置复制到另一个位置</mark>

例如：

```shell
elaina@LAPTOP-KISE8VTT:~/learn_linux$ cat first.txt
This is a .txt file.

This is the second line.

elaina@LAPTOP-KISE8VTT:~/learn_linux$ cp first.txt second.txt

elaina@LAPTOP-KISE8VTT:~/learn_linux$ cat second.txt
This is a .txt file.
This is the second line.
```



### cp命令的可选项

| 可选项    | 长选项        | 作用                                      |
| --------- | ------------- | ----------------------------------------- |
| -i        | --interactive | 覆盖前询问确认(输y确认，输n取消)          |
| `-r`/`-R` | --resursive   | <mark>递归复制目录(复制目录必须加)</mark> |
| -v        | --verbose     | 显示复制过程                              |
| -p        | --preserve    | 保留源文件的权限、时间戳、所有者等属性    |
| -a        | --archive     | 归档模式，最完整的复制                    |
| -n        | --no-clobber  | 不覆盖已存在的文件                        |

例如：

```shell
elaina@LAPTOP-KISE8VTT:~/learn_linux$ cp -i first.txt third.txt
cp：是否覆盖'third.txt'？ y

elaina@LAPTOP-KISE8VTT:~/learn_linux$ cp -i -v first.txt third.txt
'first.txt' -> 'third.txt'

elaina@LAPTOP-KISE8VTT:~/learn_linux$ cp -v . /home/elaina/test			#没加r会报错
cp: 未指定 -r；略过目录'.'

elaina@LAPTOP-KISE8VTT:~/learn_linux$ cp -rv . /home/elaina/test		#复制当前目录到新目录，复制目录时要加-r
'.' -> '/home/elaina/test'
'./third.txt' -> '/home/elaina/test/third.txt'
'./test' -> '/home/elaina/test/test'
'./test_1' -> '/home/elaina/test/test_1'
'./test_1/test_2' -> '/home/elaina/test/test_1/test_2'
'./test.txt' -> '/home/elaina/test/test.txt'
'./first.txt' -> '/home/elaina/test/first.txt'
'./second.txt' -> '/home/elaina/test/second.txt'
```



### mv命令

mv：move (移动)

```bash
mv [可选项] 源文件/目录 目标文件/目录
```

- 源文件/目录：要移动的文件/目录

<mark>作用：将文件移动到另一个位置或者重命名文件</mark>

例如：

```shell
elaina@LAPTOP-KISE8VTT:~/learn_linux$ ls
first.txt  second.txt  test  test.txt  test_1  third.txt
elaina@LAPTOP-KISE8VTT:~/learn_linux$ mv test.txt fourth.txt		#相当于重命名
elaina@LAPTOP-KISE8VTT:~/learn_linux$ ls
first.txt  fourth.txt  second.txt  test  test_1  third.txt

elaina@LAPTOP-KISE8VTT:~/learn_linux$ mv test.txt ~/
elaina@LAPTOP-KISE8VTT:~/learn_linux$ ls
first.txt  second.txt  test  test_1  third.txt
elaina@LAPTOP-KISE8VTT:~/learn_linux$ cd ..
elaina@LAPTOP-KISE8VTT:~$ ls
LibcSearcher  code  flag  flag.txt  glibc-all-in-one  learn_c  learn_linux  pwn  pwn_college  pwndbg  test.txt
```



### mv目录的可选项

| 可选项 | 长选项        | 作用                                          |
| ------ | ------------- | --------------------------------------------- |
| -i     | --interactive | <mark>覆盖前询问确认(输y确认，输n取消)</mark> |
| -f     | --force       | 强制覆盖，不提示                              |
| -n     | --no-clobber  | 不覆盖已存在的文件                            |
| -v     | --verbose     | 显示移动过程                                  |
| -u     | --update      | 仅当源文件比目标文件新或目标不存在时才移动    |
| -b     | --backup      | 覆盖前先备份目标文件（备份文件加 `~` 后缀）   |

例如：

```shell
elaina@LAPTOP-KISE8VTT:~/learn_linux$ mv -i test.txt first.txt
mv：是否覆盖'first.txt'？ n

elaina@LAPTOP-KISE8VTT:~$ mv -v ./test_1 ./test_2
已重命名 './test_1' -> './test_2/test_1'
elaina@LAPTOP-KISE8VTT:~$ cd ./test_2
elaina@LAPTOP-KISE8VTT:~/test_2$ ls
test_1

elaina@LAPTOP-KISE8VTT:~/learn_linux$ mv -b test_1.txt test_2.txt
elaina@LAPTOP-KISE8VTT:~/learn_linux$ ls
first.txt  second.txt  test  test.txt  test_1  test_2.txt  test_2.txt~  third.txt
```



### rm命令

rm：remove (删除)

格式：

```bash
rm [可选项] 文件/目录
```

<mark>作用：删除文件或目录</mark>

例如：

```shell
elaina@LAPTOP-KISE8VTT:~/learn_linux$ ls
first.txt  first_1.txt  second.txt  test  test.txt  test_1  test_2.txt  third.txt
elaina@LAPTOP-KISE8VTT:~/learn_linux$ rm first.txt
elaina@LAPTOP-KISE8VTT:~/learn_linux$ ls
first_1.txt  second.txt  test  test.txt  test_1  test_2.txt  third.txt
```



### rm命令的可选项

| 可选项      | 长选项        | 作用                                               |
| ----------- | ------------- | -------------------------------------------------- |
| -i          | --interactive | <mark>删除前逐一询问确认(输y确认，输n取消)</mark>  |
| -f          | --force       | 强制删除，不提示，不存在的文件也不报错             |
| `-r` / `-R` | --recursive   | <mark>递归删除目录 （删除目录必须加此选项）</mark> |
| -v          | --verbose     | 显示删除过程                                       |
| -d          | --dir         | 删除空目录                                         |

例如：

```shell
elaina@LAPTOP-KISE8VTT:~/learn_linux$ ls
first.txt  second.txt  test.txt  test_1  test_2.txt  third.txt
elaina@LAPTOP-KISE8VTT:~/learn_linux$ rm -i first.txt
rm：是否删除regular file 'first.txt'？ n
elaina@LAPTOP-KISE8VTT:~/learn_linux$ ls
first.txt  second.txt  test.txt  test_1  test_2.txt  third.txt

elaina@LAPTOP-KISE8VTT:~/learn_linux$ rm -i -r -v test
rm：是否进入目录'test'? y
rm：是否删除regular empty file 'test/test.txt'？ y
已删除 'test/test.txt'
rm：是否删除regular empty file 'test/first.txt'？ y
已删除 'test/first.txt'
rm：是否删除directory 'test'？ y
已删除目录 'test'
```





