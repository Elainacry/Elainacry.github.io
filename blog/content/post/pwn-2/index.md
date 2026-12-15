---
title: "PWN-2"
description: "二进制漏洞与利用——堆与堆块管理"
date: 2026-12-12
categories:
  - PWN前置知识
  - CTFpwn
tags:
  - 堆
  - glibc
  - ptmalloc
  - 学习笔记
image: "cover-pwn2.webp"
---

[TOC]

**前文：以下是我入门 PWN 的记录，欢迎各位前来观看，小弟领教！**

上一章我们聊完了栈，这一章开始啃堆。堆比栈抽象得多，我尽量多画图、多打比方。

## 什么是堆

堆是程序用于动态分配内存的一段内存区域，独立存在于内存中，介于程序内存基地址和 libc 地址之间，**从低地址向高地址生长**，是和用户打交道最多的一块区域。

举个例子理解动态分配：开一个统计表格，每人最多要填 4096 字节，如果提前给每个人都分好 4096 字节，而大多数人只填几个字，那剩下的空间全浪费了。于是 glibc 提供了 `malloc(size)` 按需分配、`free(ptr)` 归还，这套管理机制就叫 **ptmalloc**。

## 堆块（chunk）长什么样

glibc 把堆划分成一个个 **chunk**，用户拿到的指针指向 chunk 的 user data 区域，而 user data 前面藏着 16 字节的 chunk header：

```c
struct malloc_chunk {
    size_t prev_size;   // 前一个块空闲时记录其大小（否则可被前一块使用）
    size_t size;        // 本块大小 + 标志位（PREV_INUSE / IS_MMAPPED / NON_MAIN_ARENA）
    struct malloc_chunk *fd;    // 空闲时：指向后一个空闲块
    struct malloc_chunk *bk;    // 空闲时：指向前一个空闲块
};
```

> [!NOTE]
> 64 位系统下 chunk 的 size 按 **0x10（16 字节）对齐**，最低的 3 个 bit 被用作标志位。最小的 chunk 为 0x20 字节。

## malloc 与 free

申请与释放都很简单：

```c
int *ptr = (int *)malloc(0x20);   // 申请 0x20 字节
free(ptr);                        // 归还
```

`malloc(0x20)` 实际得到的 chunk 大小是多少？因为要加上 8 字节的 size 字段并做 0x10 对齐，最终 size 字段为 **0x30**：

```text
malloc(0x20) -> chunk size 0x30
```

记住换算公式：

```text
chunk_size = (request_size + 8 + 0xF) & ~0xF
```

> [!TIP]
> 调试时用 pwndbg 的 `heap`、`vis_heap_chunks` 命令可以直接看到每个 chunk 的 header 和用户区域。

## bins：空闲堆块的家

释放后的 chunk 不会立刻还给系统，而是被 glibc 挂进各种 **bin** 里等待复用：

| bin | 大小范围 | 特点 |
| --- | --- | --- |
| Fastbin | 0x20 - 0x80 | 单链表，LIFO，释放时不合并 |
| Unsortedbin | 全部空闲块的中转站 | 双向链表，malloc 时会先整理它 |
| Smallbin | < 0x400 | 双向链表，FIFO |
| Largebin | >= 0x400 | 按大小排序的双向链表 |

理解 bins 的链表结构，是后面 Fastbin Attack、Unsortedbin Attack、Unlink 等所有堆利用手法的地基。

## 小结

- 堆块 = chunk header（16 字节）+ user data
- size 按 0x10 对齐，最低 3 bit 是标志位
- 空闲块按大小进入不同的 bins 管理

下一篇我们结合一个真实的 UAF 例子，看看堆漏洞是怎么被利用的。