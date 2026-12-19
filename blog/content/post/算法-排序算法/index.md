---
title: "排序算法学习笔记"
description: "记录学习的排序算法，可供复习参考"
slug: "sort-note"
date: 2026-12-19
categories:
  - 算法
tags:
  - 算法
image: "cover.webp"
customToc:
  - title: "排序的基本概念"
    anchor: "#排序"
  - title: "一表总结时间复杂度和空间复杂度"
    anchor: "#排序算法总结"
  - title: "插入排序"
    anchor: "#插入排序"
    children:
      - title: "直接插入排序"
        anchor: "#直接插入排序"
      - title: "折半插入排序"
        anchor: "#折半插入排序"
      - title: "希尔排序"
        anchor: "#希尔排序"
  - title: "交换排序"
    anchor: "#交换排序"
    children:
      - title: "冒泡排序"
        anchor: "#冒泡排序"
      - title: "快速排序"
        anchor: "#快速排序"
  - title: "选择排序"
    anchor: "#选择排序"
    children:
      - title: "简单选择排序"
        anchor: "#简单选择排序"
      - title: "树形选择排序"
        anchor: "#树形排序"
      - title: "堆排序"
        anchor: "#堆排序"
  - title: "归并排序"
    anchor: "#归并排序"
    children:
      - title: "2-路归并排序"
        anchor: "#2-路归并排序"
  - title: "计数排序"
    anchor: "#计数排序"
  - title: "基数排序"
    anchor: "#基数排序"
---




### 排序

排序：按关键字的非递减或者非递增的顺序对一组记录进行排列的的操作；即使关键字按非递减或者非递增的方式排列

按数据量可以分为：

- 内部排序：要处理的关键字的数据量可以完全放到内存中，然后进行排序操作
- 外部排序：要处理的关键字的数据量不能完全放到内存中，需要不断对外存进行访问

按排序的方法可以分为：

- 插入类：将无序子序列中的一个或几个记录`插入有序序列`，从而增加记录的有序子序列的长度；常用算法：直接插入，折半插入，希尔排序
- 交换类：通过`交换`无序序列中的记录从而得到其中关键字`最小或最大`的记录，并将它加入有序子序列中；常用算法：冒泡排序，快速排序
- 选择类：从记录的无序子序列中`选择关键字最小或最大`的记录，并将它加入有序子序列中；常用算法：简单选择排序，树形选择排序，堆排序
- 归并类：通过归并两个或两个以上的记录`有序子序列`，逐步增加记录有序序列的长度；常用算法：2-路归并排序算法
- 分配类：是唯一一类`不需要进行关键字比较`的排序方法；常用排序：基数排序



### 排序算法的稳定性

稳定性指R1和R2在进行排序之后的先后顺序不变；比如R1在R2前面，排序后R1仍在R2前面，则称该算法是稳定排序的



### 排序算法效率的评价指标

分为：

- 时间复杂度：对于排序算法，主要的执行时间集中在关键字比较和移动操作，所以目标是减少关键字的比较次数和移动次数
- 空间复杂度：这里的空间复杂度指的是除了原本的关键字记录外，需要额外的空间的数据量

还可以从最好情况、最坏情况、平均情况的角度进行评价



### 排序算法总结

![849589-20180402133438219-1946132192](./media/排序算法总和/849589-20180402133438219-1946132192.png)



### 插入排序

将无序子序列中的一个或几个记录`插入有序序列`，从而增加记录的有序子序列的长度

常用算法：

- 直接插入排序[直接插入排序](#直接插入排序)
- 折半插入排序[折半插入排序](#折半插入排序)
- 希尔排序[希尔排序](#希尔排序)



### 直接插入排序

这个排序的思路很简单，将数组划分成已排序和未排序两个部分，然后从未排序中选取一个或者多个关键字，然后插入到已排序的部分

![img](./media/排序算法总和/849589-20171015225645277-1151100000.gif)

具体实现：先将要插入的关键字和已排序的最大关键字比较：

- 如果大于最大关键字，则插入到最大关键字后面
- 如果小于最大关键字，则从最大关键字往前找，一直找到一个关键字小于等于目标关键字，然后将目标关键字插入到该关键字后面

插入的操作主要通过移动元素来实现



### 代码实现

这里设置的数组索引0不存储数据，可以设置哨兵来排序

不设置哨兵的排序

```c++
typedef int KeyType;

void Insert_Sort(KeyType* list, int length)
{
    for(int i = 2; i<= length;i++)			//索引1已经是已排序序列，所以从索引2开始插入
    {
        if(list[i] < list[i-1])				//如果比最大关键字小，则要进行插入操作
        {
            list[0] = list[i];				//借用索引0作为临时存储空间
            int j;
            for(j = i - 1;j>0 && list[j]>list[0];j--)	//找到最后一个小于等于目标关键字的关键字
            {
                list[j+1] = list[j];		//每次向后移动一个元素
            }
            list[j+1] = list[0];			//找到该关键字，然后将目标关键字插入到该关键字后面
        }
    }
}
```

设置哨兵的排序(不用判断j是否大于0)

```c++
typedef int KeyType;

void Insert_Sort(KeyType* list, int length)
{
    for(int i = 2; i<= length;i++)			//索引1已经是已排序序列，所以从索引2开始插入
    {
        if(list[i] < list[i-1])				//如果比最大关键字小，则要进行插入操作
        {
            list[0] = list[i];				//借用索引0作为临时存储空间
            int j;
            for(j = i - 1;list[j]>list[0];j--)	//找到最后一个小于等于目标关键字的关键字
            {
                list[j+1] = list[j];		//每次向后移动一个元素
            }
            list[j+1] = list[0];			//找到该关键字，然后将目标关键字插入到该关键字后面
        }
    }
}
```



### 直接插入算法评价

这里是找到最后一个小于等于目标关键字的关键字，所以不会改变同一个关键字的先后顺序，所以该算法是稳定排序

时间复杂度：最好情况是比较n次，然后不移动元素；最坏情况是比较$n^2$量级次，移动$n^2$量级次；所以时间复杂度是$O(n^2)$

空间复杂度：这里需要一个变量来存储目标关键字，防止移动时被覆盖，所以复杂度是$O(1)$



### 折半插入排序

折半插入排序是对直接插入排序的查找操作的优化，采用二分查找的方式来查找最后一个小于等于目标关键字的关键字



### 代码实现

这里的数组索引0不存储数据

```c++
typedef int KeyType;

void Insert_Sort(KeyType* list, int length)
{
    for (int i = 2; i <= length; i++)			//索引1已经是已排序序列，所以从索引2开始插入
    {
        if (list[i] < list[i - 1])				//如果比最大关键字小，则要进行插入操作
        {    
            list[0] = list[i];                  //借用索引0作为临时存储空间
            int low = 1, high = i - 1;			//在从1到i-1区间查找元素，所以设置左边界为1，右边界为i-1
            int mid;
            while (low <= high)
            {
                mid = low + (high - low) / 2;
                if (list[mid] > list[0])    high = mid - 1;	//如果大于目标关键字，就减小右边界
                else    low = mid + 1;			//如果找到小于等于目标关键字的索引，就查找右区间是不是还有符合的索引，所以增大左边界
            }
            for (int j = i-1; j >= high+1; j--)	//最后high右边是比目标关键字大的索引，所以插入到high+1位置；或者low指向的是第一个大于目标关键字的索引
            {
                list[j + 1] = list[j];
            }
            list[high + 1] = list[0];
        }
    }
}
```



### 折半插入算法评价

这里和直接插入算法类似，找到小于等于目标关键字的索引时，还会向右查找，所以这个算法时稳定排序

时间复杂度：这里只是改变查找插入位置的操作，没有修改移动元素的操作，所以时间复杂度还是$O(n^{2})$

空间复杂度：这里需要一个变量来存储目标关键字，防止移动时被覆盖，所以复杂度是$O(1)$



### 希尔排序

希尔排序，也称缩小增量排序

这个算法的主要思想是通过设置不同的步长，将数组分成多个子序列进行排序

- 在同一个步长下，数组可以被分成多个子序列，然后对这些子序列进行排序

- 接着减小步长，得到多个子序列，按照同样的方式继续排序

- 最后步长减为1，这样就回到原来的数组，但是元素已经近似有序，所以只需要调整部分元素即可

![img](./media/排序算法总和/420f5c5abac4bb459aaee2f95aaaf35f.gif)



### 希尔排序的一些命题

通过上述的分析知道，选择一个合适的步长序列能够加快排序效率，就有一些与步长序列有关的命题

### 命题1

若间距序列为 $𝐻 = {2^𝑘 −1 ∣𝑘 =1,2,…,⌊log2⁡𝑛⌋}$（从大到小)，则希尔排序算法的时间复杂度为 $O(𝑛^{\frac{3}{2}})$

### 命题2

若间距序列为 $𝐻 = \{𝑘 = 2^𝑝 ⋅3^𝑞 ∣𝑝,𝑞 ∈ℕ,𝑘 ≤𝑛\}$（从大到小)，则希尔排序算法的时间复杂度为 $O(nlog⁡^2n)$



### 希尔排序里步长序列的选择

希尔排序的性能几乎完全取决于步长序列（gap sequence）的选择

选择步长序列的3条原则：

- 必须递减，且最后一步必须为 1 ——最后退化成完整插入排序，才能保证最终完全有序。

- 相邻步长尽量互质 （不要互为倍数）。若步长是倍数关系，容易退化到 O(n²)。

- 首步长不宜过大或过小 ——过大接近`n/2` 时退化成 n/2 组，过小则失去"先大步粗排"的意义。

| 序列           | 递推/公式                    | 示例              | 最坏复杂度   | 特点                                |
| -------------- | ---------------------------- | ----------------- | ------------ | ----------------------------------- |
| **Shell 原始** | `n/2, n/4, …, 1`             | 8, 4, 2, 1        | $O(n²)$      | 最简单，教学常用；n 为 2 的幂时退化 |
| **Knuth**      | `h = 3h + 1`，即 `(3^k−1)/2` | 1, 4, 13, 40, 121 | $O(n^{1.5})$ | 实现简单、性能稳定，**最常用推荐**  |
| **Hibbard**    | `2^k − 1`                    | 1, 3, 7, 15, 31   | $O(n^{1.5})$ | 相邻互质，比 Shell 好               |



### 代码实现-选择shell原始步长序列

这里数组的索引0不存储数据

这里选择shell原始的步长序列，即n/2, n/4, ....., 1（最后一定是1)

代码实现：

```c++
typedef int KeyType;

//shell原始步长序列
void Shell_Sort(KeyType* list, int length)
{
	int gap;
	for (gap = length / 2; gap > 0; gap /= 2)			//gap从length/2，一直除以2下去
	{
		for (int i = gap + 1; i <= length; i++)			//类似于直接插入排序，把gap看成1就行，从gap+1开始插入前面的有序序列
		{
			if (list[i] < list[i - gap])				//比最大关键字小就进行插入操作
			{
				list[0] = list[i];						//借用索引0作为临时存储空间
				int j;
				for (j = i - gap; j > 0 && list[j] > list[0]; j -= gap)		//这里要确保j>0，找到最后小于等于目标关键字的索引
				{
					list[j + gap] = list[j];			//按步长gap向右移动元素
				}
				list[j + gap] = list[0];				//将目标关键字插入到该关键字后面，这里步长是gap，所以是j+gap
			}
		}
	}
}
```



### 代码实现-选择Knuth步长序列

根据Knuth步长序列$a_{n+1} = 3*a_n+1$推导通项公式：(取$a_1=1$)

->$a_{n+1}+t=3*(a_n+t)$

->$a_{n+1} = 3*a_n+2*t$

则$2 *t = 1$，即$t=\frac12$

则$a_{n+1}+\frac12=3*(a_n+\frac12)$

则$a_n+\frac12=(a_1+\frac12)*3^{n-1}$，即$a_n+\frac12=\frac32*3^{n-1}$，即$a_n+\frac12=\frac12*3^{n}$

则$a_n=\frac{(3^n-1)}2$



这里数组的索引0不存储数据

首先要根据数组长度找到最大步长即3*gap+1<length，然后从大到小减小步长，接着类似shell原始步长序列的操作进行排序

代码实现：

```c++
typedef int KeyType;

//Knuth步长序列
void Shell_Sort(KeyType* list, int length)
{
	int gap = 1;								//初始化gap的最小值为1
	while (gap < length / 3)					//这里等价于3*gap+1<length，采用除法可以避免整数溢出
	{
		gap = gap * 3 + 1;						//根据Knuth公式计算下一个gap
	}
	for (; gap > 0; gap /= 3)					//这时的gap是最大步长，然后从大到小，每次除以3(因为是3*gap+1，最后一定会得到1)
	{
		for (int i = gap + 1; i <= length; i++)	//类似于直接插入排序，把gap看成1就行，从gap+1开始插入前面的有序序列
		{
			if (list[i] < list[i - gap])		//比最大关键字小就进行插入操作	
			{
				int j;
				list[0] = list[i];				//借用索引0作为临时存储空间
				for (j = i - gap; j > 0 && list[j] > list[0]; j-=gap)	//这里要确保j>0，找到最后小于等于目标关键字的索引
				{
					list[j + gap] = list[j];	//按步长gap向右移动元素
				}
				list[j + gap] = list[0];		//将目标关键字插入到该关键字后面，这里步长是gap，所以是j+gap
			}
		}
	}
}
```



### 希尔排序算法评价

由于希尔排序是根据步长序列进行插入排序，所以无法保证相等关键字的先后顺序不变，所以希尔排序是不稳定排序

时间复杂度：希尔排序的时间复杂度根据步长序列而改变，一般认为时间复杂度是$O(n^{\frac32})$

空间复杂度：和直接插入排序一样，需要一个变量来保存待插入关键字，空间复杂度是$O(1)$



### 插入排序总结

| 排序方法     | 最好时间     | 最差时间   | 平均时间                                   | 辅助空间 | 稳定性 |
| :----------- | :----------- | :--------- | :----------------------------------------- | :------- | :----- |
| 直接插入排序 | $O(n)$       | $O(n^{2})$ | $O(n^{2})$                                 | $O(1)$   | 稳定   |
| 折半插入排序 | $O(nlog_2n)$ | $O(n^{2})$ | $O(n^{2})$                                 | $O(1)$   | 稳定   |
| 希尔排序     | $O(nlog_2n)$ | $O(n^{2})$ | 与增量算法有关，一般认为是$O(n^{\frac32})$ | $O(1)$   | 不稳定 |



### 交换排序

通过`交换`无序序列中的记录从而得到其中关键字`最小或最大`的记录，并将它加入有序子序列中

常用算法：

- 冒泡排序[冒泡排序](#冒泡排序)
- 快速排序[快速排序](#快速排序)



### 冒泡排序

冒泡排序的思路很简单，从开头开始，比较相邻两个元素的大小，如果不是有序就交换顺序，依次比较下去，最后整个数组最大的关键字就会移到数组尾部

这样尾部往前就是未排序序列，每一趟都能从未排序序列中通过交换找到最大值并移到该序列的尾部，一直比较到没有交换为止

![img](./media/排序算法总和/849589-20171015223238449-2146169197.gif)

<mark>注意：冒泡排序里，如果检测到没有交换的操作，说明整个数组已经有序了，所以可以提前结束</mark>



### 代码实现

这里数组的索引0不存储数据

```c++
typedef int KeyType;

void Bubble_Sort(KeyType* list, int length)
{
	bool flag = true;					//记录是否有进行交换操作，有进行交换：flag=true；没有进行交换：flag=false
	for (int i = length; i > 0; i--)	//i从length开始，每次最大值就会移到尾部
	{
		flag = false;					//先记为没有进行交换，flag=false
		for (int j = 1; j < i; j++)
		{
			if (list[j] > list[j + 1])	//如果相邻两个元素不是有序的，就交换位置
			{
				list[0] = list[j];		//借用索引0作为临时存储空间
				list[j] = list[j + 1];
				list[j + 1] = list[0];
				flag = true;			//记录有进行交换操作，flag=true
			}
		}
		if (!flag)	break;				//如果没有进行交换操作，说明数组已经有序，可以直接退出
	}
}
```

还有一种last_swap的版本，因为外部的i控制右边界，每次只会减1，实际是只用控制右边界到最后一次交换的位置(该位置右边都有序)

```c++
typedef int KeyType;

void Bubble_Sort(KeyType* list, int length)
{
	int right = length;					//初始化右边界为length
	while (right > 1)					//如果大于1，说明可能还要排序；如果小于1，则可以结束排序
	{
		int last_swap = 1;				//初始化最后交换位置为1，如果不为1，说明至少有两个元素可能要排序；如果为1，说明刚好排序结束
		for (int i = 1; i < right; i++)	//从1到右边界进行冒泡排序
		{
			if (list[i] > list[i + 1])
			{
				list[0] = list[i];
				list[i] = list[i + 1];
				list[i + 1] = list[0];
				last_swap = i;			//记录最后发生交换的位置，此时右边已经是有序的
			}
		}
		right = last_swap;				//更新右边界为最后发生交换的位置，减少重复比较后面可能有序的部分
	}
}
```



### 冒泡排序算法评价

在交换过程中，相同的关键字之间不会进行交换，所以该排序是稳定排序

由于相邻两个关键字需要比较和排序，所以时间复杂度是$O(n^2)$

空间复杂度：$O(1)$



### 快速排序

快速排序采用的是分治的思想，先选定一个枢轴，然后根据这个枢轴将整个数组划分成左右两个子序列：

- 左边序列的所有关键字都小于枢轴
- 右边序列的所有关键字都大于枢轴

这样就确定这个枢轴最后的位置，然后就将问题转换成排序这两个子序列，所以可以递归下去，继续划分出两个子序列

最后递归到划分的子序列只有一个元素，此时和枢轴组成的序列就是一个有序序列

<mark>每次递归都能确定一个元素的最终位置，所以递归n次就可以将整个序列排序好</mark>

![img](./media/排序算法总和/27aa031f2386a1a91f350b58929cd385.gif)



### 选取枢轴

快速排序的实现首先是选取合适的枢轴

| 策略                        | 做法                                 | 最坏情况                              | 适用场景                 |
| --------------------------- | ------------------------------------ | ------------------------------------- | ------------------------ |
| 固定选首/尾元素             | 直接取 `list[left]` 或 `list[right]` | O(n²)，已排序数组必踩坑               | 教学演示，数据随机时可用 |
| 随机选择                    | 随机取下标与首元素交换               | 期望 O(n log n)，坏运气概率极低       | 通用，无法预知输入分布时 |
| 三数取中（median-of-three） | 取首、中、尾三个元素的中位数         | 仍 O(n²)，但需刻意构造（killer 序列） | 工程实践中最常用         |



### 划分序列

选定枢轴后，就需要根据枢轴来划分序列，有三种划分序列的方法：

- hoare版本
- 挖坑法
- 前后指针法



### hoare版本

hoare的基本思想是设置头尾指针，然后找到两个不符合要求的关键字，然后交换，直到两个指针相遇

具体思路：

- 首先选择枢轴，这里选择最左边的关键字作为枢轴
- 然后设置头尾指针，让尾指针先移动，直到找到比枢轴小的值才停下
- 接着让头指针移动，直到找到比枢轴大的值才停下
- 交换头尾指针指向的关键字
- 重复上述操作，直到两个指针相遇，此时left指向的关键字一定比枢轴小，所以再将left指向的关键字和枢轴交换

代码实现：

```c++
//交换a和b指向的数据
void Swap(KeyType* a, KeyType* b)
{
	KeyType temp;
	temp = *a;
	*a = *b;
	*b = temp;
}

//这里选取枢轴的策略: 选取最左边的值作为枢轴
//选择Hoare版本划分序列，根据给定的左边界和右边界对数组进行划分，返回枢轴对应的索引
//如果选取最左边的值作为枢轴，则先移动右边界
int Hoare_Partition(KeyType* list, int left, int right)
{
	int pivot = left;				//选取最左边的值作为枢轴
	while (left < right)
	{
		for (; right > left && list[right] >= list[pivot]; right--);	//移动尾指针，找到比枢轴小的元素就会停下来
		for (; left < right && list[left] <= list[pivot]; left++);		//移动头指针，找到比枢轴大的元素就会停下来
		//交换左右边界的值
		Swap(&list[left], &list[right]);
	}
	//相遇点对应的关键字小于等于枢轴，所以交换枢轴和左边界的值
	Swap(&list[left], &list[pivot]);
	return left;					//返回枢轴的索引
}
```



### 挖坑法

挖坑法的基本思想和hoare版本类似，设置头尾指针，只是这个方法会设置一个临时变量来存储枢轴，这样就有一个位置没有用了，所以直接覆盖，而不是交换

具体思路：

- 首先选择枢轴，这里选择最左边的关键字作为枢轴
- 然后设置头尾指针，让尾指针先移动，直到找到比枢轴小的值才停下
- 这里因为选取最左边的关键字为枢轴，所以left位置没有用，所以用right的值覆盖left
- 接着让头指针移动，直到找到比枢轴大的值才停下
- 前面right的值覆盖了left，此时right位置没有用，所以用left的值覆盖right
- 重复上述操作，直到两个指针相遇，此时left指向的关键字没有用，所以直接用枢轴的值覆盖left

代码实现：

```c++
//这里选取枢轴的策略: 选取最左边的值作为枢轴
//选择挖坑法划分序列，根据给定的左边界和右边界对数组进行划分，返回枢轴对应的索引
//选取最左边的值作为枢轴，则先移动右边界
int Hole_Partition(KeyType* list, int left, int right)
{
	KeyType pivotkey = list[left];			//创建临时变量保存枢轴的值
	while (left < right)
	{
		for (; right > left && list[right] >= pivotkey; right--);		//移动尾指针，找到比枢轴小的元素就会停下来
		list[left] = list[right];			//这时left值已经没有用了，所以直接用right对应的值覆盖
		for (; left < right && list[left] <= pivotkey; left++);			//移动头指针，找到比枢轴大的元素就会停下来
		list[right] = list[left];			//覆盖完left后，right的值就没有用了，所以再用left对应的值覆盖
	}
	//相遇点的值已经没有用了，所以直接用枢轴来覆盖
	list[left] = pivotkey;
	return left;							//返回枢轴的索引
}
```



### 前后指针法

前后指针法的思路比较简单，设置两个指针，一个指针负责指向可以交换的位置，另一个指针负责从头到尾移动查找大于枢轴的关键字

代码实现：

```c++
//这里选取枢轴的策略: 选取最左边的值作为枢轴
//选择前后指针法划分序列，根据给定的左边界和右边界对数组进行划分，返回枢轴对应的索引
int Pre_Cur_Partition(KeyType* list, int left, int right)
{
	int pivot = left;							//选取最左边的值作为枢轴
	int pre = left;								//最开始pre指向左边界
	int cur = pre + 1;							//cur指针初始化为pre+1
	while (cur <= right)						//cur指针移到右边界就结束
	{
		if (list[cur] < list[pivot])			//遇到比枢轴小的关键字就停下来
		{
            pre++;								//右移pre，此时pre指向可以交换的位置
			Swap(&list[pre], &list[cur]);		//交换pre和cur的数据，这样pre指向的数据一定比枢轴小
		}
		cur++;
	}
	//最后pre指向的数据一定比枢轴小，所以交换pre和枢轴的数据
	Swap(&list[pivot], &list[pre]);
	return pre;									//返回枢轴的索引
}
```



### 三种划分序列方法总结

| 对比维度       | Hoare 交换式                                     | 挖坑填数(常用)                                               | 前后指针（Lomuto 变体）                              |
| -------------- | ------------------------------------------------ | ------------------------------------------------------------ | ---------------------------------------------------- |
| 基本思想       | 左右指针双向对撞，找到一对逆序元素就交换         | 枢轴缓存到局部变量留"坑"，对端扫到违规元素就填坑，坑随之前移 | `pre` 维护小区右边界，`cur` 单向扫描，遇小数换入小区 |
| 指针行为       | 双向相向，右指针先动                             | 双向相向，坑在哪端对端先动                                   | 同向单扫，`cur` 每轮必进                             |
| 枢轴处理       | 留在数组内，每轮访问 `list[pivot]`，最后交换归位 | 读一次存入局部变量，最后直接回填                             | 留在数组内，每轮访问 `list[pivot]`，最后交换归位     |
| 过程不变量     | 左指针左侧全小，右指针右侧全大                   | 坑的一侧全小、另一侧全大                                     | `(left, pre]` 恒小，`[pre+1, cur)` 恒大              |
| 比较次数       | ≈ n                                              | ≈ n                                                          | 恰好 n-1                                             |
| 数据移动量     | 3×交换次数                                       | **≈交换次数（最少，省 2/3）**                                | 3×小数个数（最多，含自交换）                         |
| 划分复杂度     | O(n)                                             | O(n)                                                         | O(n)                                                 |
| 整体复杂度     | 平均 O(n log n)，最坏 O(n²)                      | 平均 O(n log n)，最坏 O(n²)                                  | 平均 O(n log n)，最坏 O(n²)                          |
| 重复元素       | 良好，能扫过相等区                               | 良好                                                         | 相等元素全堆一侧，划分不平衡                         |
| 链表支持       | ✗ 需双向遍历                                     | ✗ 需双向遍历                                                 | **✓ 天然支持**                                       |
| 实现难度       | 易错（指针顺序、返回值）                         | 中等                                                         | **最直观**                                           |
| 元素越大越划算 | 一般                                             | 优势放大（大结构体只搬 1/3 数据）                            | 一般                                                 |



### 采用三数取中的挖坑法划分序列

三数取中来选取枢轴能稳定进行排序，由于挖坑法要从头尾指针出发查找，所以枢轴要存在最左边或者最右边，这里存在最左边

这里有两种版本

第一种版本(常用)：利用交换将三个数排成：list[left] <= list[mid] <= list[right]，最后交换left和mid

```c++
void Swap(KeyType* a, KeyType* b)
{
	KeyType temp;
	temp = *a;
	*a = *b;
	*b = temp;
}

//选取中间值，同时将中间值存到left位置
void Select_Mid(KeyType* list, int left, int right)
{
	int mid = left + (right - left) / 2;
	//通过3次交换函数，对这三个值进行简单排序: list[left] <= list[mid] <= list[right]
	if (list[left] > list[mid])
		Swap(&list[left], &list[mid]);
	if (list[left] > list[right])
		Swap(&list[left], &list[right]);
	if (list[mid] > list[right])
		Swap(&list[mid], &list[right]);
	Swap(&list[left], &list[mid]);			//最后交换left和mid，使left存储中间值，可以直接类似调用挖坑法
}

int Hole_Partition(KeyType* list, int left, int right)
{
	Select_Mid(list, left, right);			//从首尾和中间索引三个值里找到中间值，然后中间值放在left位置，最小值放在mid位置，最大值放在right位置
	KeyType pivotkey = list[left];			//记录枢轴对应的关键字
	while (left < right)
	{
		for (; right > left && list[right] >= pivotkey; right--);		//找到比枢轴小的元素就会停下来
		list[left] = list[right];			//这时left值已经没有用了，所以直接用right对应的值覆盖
		for (; left < right && list[left] <= pivotkey; left++);			//找到比枢轴大的元素就会停下来
		list[right] = list[left];			//覆盖完left后，right的值就没有用了，所以再用left对应的值覆盖
	}
	//相遇点的值已经没有用了，所以直接用枢轴来覆盖
	list[left] = pivotkey;
	return left;					//返回枢轴的索引
}
```

第二种版本：单纯查找中间值，先找到最大最小值的索引，然后得到中间值的索引，最后交换left和mid

```c++
void Swap(KeyType* a, KeyType* b)
{
	KeyType temp;
	temp = *a;
	*a = *b;
	*b = temp;
}

//这里选取首尾和中间值，这三个值的中间值作为枢轴
//选择挖坑法进行划分序列
int Hole_Partition_Mid(KeyType* list, int left, int right)
{
	int mid = left + (right - left) / 2;
    //得到最大值对应的索引
	int max = (list[right] > list[mid] ? (list[right] > list[left] ? right : left) : (list[mid] > list[left] ? mid : left));
    //得到最小值对应的索引
	int min = (list[right] > list[mid] ? (list[mid] > list[left] ? left : mid) : (list[right] > list[left] ? left : right));
    //作差得到中间值对应的索引
	int mid_pos = left + mid + right - max - min;
	KeyType pivotkey = list[mid_pos];
	Swap(&list[mid_pos], &list[left]);
	while (left < right)
	{
		for (; right > left && list[right] >= pivotkey; right--);		//找到比枢轴小的元素就会停下来
		list[left] = list[right];			//这时left值已经没有用了，所以直接用right对应的值覆盖
		for (; left < right && list[left] <= pivotkey; left++);			//找到比枢轴大的元素就会停下来
		list[right] = list[left];			//覆盖完left后，right的值就没有用了，所以再用left对应的值覆盖
	}
	//相遇点的值已经没有用了，所以直接用枢轴来覆盖
	list[left] = pivotkey;
	return left;					//返回枢轴的索引
}
```



### 递归调用实现快速排序

这里数组索引0不存储数据，选用挖坑法的划分序列方式，选用三数取中的方法选取枢轴

```c++
void Swap(KeyType* a, KeyType* b)
{
	KeyType temp;
	temp = *a;
	*a = *b;
	*b = temp;
}

//选取中间值，同时将中间值存到left位置
void Select_Mid(KeyType* list, int left, int right)
{
	int mid = left + (right - left) / 2;
	//通过3次交换函数，对这三个值进行简单排序: list[left] <= list[mid] <= list[right]
	if (list[left] > list[mid])
		Swap(&list[left], &list[mid]);
	if (list[left] > list[right])
		Swap(&list[left], &list[right]);
	if (list[mid] > list[right])
		Swap(&list[mid], &list[right]);
	Swap(&list[left], &list[mid]);			//最后交换left和mid，使left存储中间值，可以直接类似调用挖坑法
}

int Hole_Partition(KeyType* list, int left, int right)
{
	Select_Mid(list, left, right);			//从首尾和中间索引三个值里找到中间值，然后中间值放在left位置，最小值放在mid位置，最大值放在right位置
	KeyType pivotkey = list[left];			//记录枢轴对应的关键字
	while (left < right)
	{
		for (; right > left && list[right] >= pivotkey; right--);		//找到比枢轴小的元素就会停下来
		list[left] = list[right];			//这时left值已经没有用了，所以直接用right对应的值覆盖
		for (; left < right && list[left] <= pivotkey; left++);			//找到比枢轴大的元素就会停下来
		list[right] = list[left];			//覆盖完left后，right的值就没有用了，所以再用left对应的值覆盖
	}
	//相遇点的值已经没有用了，所以直接用枢轴来覆盖
	list[left] = pivotkey;
	return left;					//返回枢轴的索引
}

//这里选取挖坑法进行划分序列，采用三数取中的方式选取枢轴
void QSort(KeyType* list, int low, int high)
{
	if (low < high)					//如果有两个元素以上才划分，单个元素本身有序，已经可以确定最后的位置
	{
		int pivot = Hole_Partition(list, low, high);	//得到枢轴的索引
		Quick_Sort(list, low, pivot - 1);				//快速排序左序列
		Quick_Sort(list, pivot + 1, high);				//快速排序右序列
	}
}

//快速排序总接口
void Quick_Sort(KeyType* list, int length)
{
    QSort(list, 1, length);
}
```



### 非递归调用实现快速排序

当数据量很大时，即使选取三数取中的方式也容易导致递归深度过大，带来栈溢出，触发段错误，所以可以采用循环的方式来实现快速排序

每次递归调用其实保存的就是调用前的左右边界，所以用一个栈来存储这个左右边界即可

每次划分都能得到两个新的左右边界，然后先完成这些左右边界才会完成`上一层的另一个的右边界`，所以用一个栈来存储这个另一个左右边界

这里数组索引0不存储数据，选用挖坑法的划分序列方式，选用三数取中的方法选取枢轴

代码实现：

```c++
#include<stack>

//创建左右边界结构体，方便在栈的push和pop
struct Range
{
	int left;
	int right;
};

void Swap(KeyType* a, KeyType* b)
{
	KeyType temp;
	temp = *a;
	*a = *b;
	*b = temp;
}

//选取中间值，同时将中间值存到left位置
void Select_Mid(KeyType* list, int left, int right)
{
	int mid = left + (right - left) / 2;
	//通过3次交换函数，对这三个值进行简单排序: list[left] <= list[mid] <= list[right]
	if (list[left] > list[mid])
		Swap(&list[left], &list[mid]);
	if (list[left] > list[right])
		Swap(&list[left], &list[right]);
	if (list[mid] > list[right])
		Swap(&list[mid], &list[right]);
	Swap(&list[left], &list[mid]);			//最后交换left和mid，使left存储中间值，可以直接类似调用挖坑法
}

int Hole_Partition(KeyType* list, int left, int right)
{
	Select_Mid(list, left, right);			//从首尾和中间索引三个值里找到中间值，然后中间值放在left位置，最小值放在mid位置，最大值放在right位置
	KeyType pivotkey = list[left];			//记录枢轴对应的关键字
	while (left < right)
	{
		for (; right > left && list[right] >= pivotkey; right--);		//找到比枢轴小的元素就会停下来
		list[left] = list[right];			//这时left值已经没有用了，所以直接用right对应的值覆盖
		for (; left < right && list[left] <= pivotkey; left++);			//找到比枢轴大的元素就会停下来
		list[right] = list[left];			//覆盖完left后，right的值就没有用了，所以再用left对应的值覆盖
	}
	//相遇点的值已经没有用了，所以直接用枢轴来覆盖
	list[left] = pivotkey;
	return left;					//返回枢轴的索引
}

//用非递归形式实现快速排序
void Quick_Sort(KeyType* list, int left, int right)
{
	stack<Range> range_stack;			//先创建存储左右边界结构体的栈
	range_stack.push({ left, right });	//将开始的左右边界压入栈
	while (!range_stack.empty())		//栈不为空，说明还有序列要排序；一直排序到栈空为止
	{
		Range r = range_stack.top();	//取栈顶元素
		range_stack.pop();				//将栈顶元素弹出

		if (left < right)				//类似之前的递归调用，至少有两个元素时才进行划分排序
		{
			int pivot = Hole_Partition(list, r.left, r.right);	//进行划分序列操作
			range_stack.push({ left, pivot - 1 });				
			range_stack.push({ pivot + 1, right });				//划分序列后就会得到两个新序列，分别将这两个新序列的左右边界压入栈
		}
	}
}
```



### 快速排序算法评价

快速排序在划分操作时，无法确保相同关键字的先后顺序不变，所以该排序不是稳定排序

| 属性           | 内容                                                |
| -------------- | --------------------------------------------------- |
| 算法思想       | 分治：选枢轴 → 划分（左小右大）→ 递归排序两个子区间 |
| 最好时间复杂度 | O(n log n)（每次划分均平衡）                        |
| 平均时间复杂度 | **O(n log n)**                                      |
| 最坏时间复杂度 | O(n²)（每次划分极不平衡，如固定端点遇已排序数据）   |
| 空间复杂度     | 平均 O(log n)，最坏 O(n)（递归/栈深度）             |
| 稳定性         | **不稳定**（远距离交换会打乱相等元素的相对顺序）    |
| 适用数据结构   | 数组（随机访问）；前后指针划分可扩展到链表          |



### 交换排序总结

| 排序方法 | 最好时间     | 最差时间 | 平均时间     | 辅助空间    | 稳定性 |
| -------- | ------------ | -------- | ------------ | ----------- | ------ |
| 冒泡排序 | $O(n)$       | $O(n^2)$ | $O(n^2)$     | $O(1)$      | 稳定   |
| 快速排序 | $O(nlog_2n)$ | $O(n^2)$ | $O(nlog_2n)$ | $O(log_2n)$ | 不稳定 |



### 选择排序

从记录的无序子序列中`选择关键字最小或最大`的记录，并将它加入有序子序列中

常用算法：

- 简单选择排序[简单选择排序](#简单选择排序)
- 树形选择排序[树形选择排序](#树形排序)
- 堆排序[堆排序](#堆排序)



### 简单选择排序

简单选择排序的思路很简单，每次从未排序的序列里选择最大值或最小值，然后交换到数组的尾部或者头部，这样从后往前或者从前往后排序

![img](./media/排序算法总和/be071b4b7b61a7d9b746b75d7ec3e0c7.gif)



### 代码实现

```c++
typedef int KeyType;

void Swap(KeyType* a, KeyType* b)
{
	KeyType temp;
	temp = *a;
	*a = *b;
	*b = temp;
}

//这里选择选取最小值，然后交换到序列头部
void Simple_Select_Sort(KeyType* list, int length)
{
	for (int i = 1; i < length; i++)			//从索引1开始一直到length-1，因为最后length只有一个元素，所以不需要进行排序了
	{
		int min_pos = i;						//记录最小值对应的索引，初始化为i
		for (int j = i + 1; j <= length; j++)	//从i+1开始查找是否还有更小的关键字
		{
			if (list[min_pos] > list[j])		//如果找到更小的关键字就记录对应的索引
			{
				min_pos = j;
			}
		}
		if(min_pos != i)						//如果最小值不是i，就将i和min_pos对应值交换
			Swap(&list[i], &list[min_pos]);
	}
}
```

也可以每一次查找最小值和最大值，然后分别交换到左右边界：

```c++
//双向选择排序，每次选取最小值和最大值，分别交换到左右边界
void Double_Select_Sort(KeyType* list, int length)
{
	int left = 1;								//初始化左边界为1
	int right = length;							//初始化右边界为length
	while (left < right)						//两指针相遇时说明排序结束
	{
		int min_pos = left, max_pos = left;		//初始化最小值和最大值索引为左边界
		for (int i = left+1; i <= right; i++)	//从left+1开始查找最小值和最大值
		{
			if (list[min_pos] > list[i])		//找到更小的关键字
				min_pos = i;
			if (list[max_pos] < list[i])		//找到更大的关键字
				max_pos = i;
		}
		if (min_pos != left)					
		{
			Swap(&list[min_pos], &list[left]);	//交换最小值到左边界
			if (max_pos == left)				//如果最大值正好指向left，此时交换完min_pos指向的是最大值，所以max_pos应该置为min_pos
			{
				max_pos = min_pos;
			}
		}
		if (max_pos != right)
		{
			Swap(&list[max_pos], &list[right]);	//交换最大值到右边界
		}
		left++;			//增大左边界
		right--;		//减小右边界
	}
}
```



### 简单选择排序算法评价

| 项目           | 内容                                                  |
| -------------- | ----------------------------------------------------- |
| 核心思想       | 每轮从无序区选出最小值，将其交换到无序区头部          |
| 查找最小值     | 从当前无序区头部开始扫描，用 `min_pos` 记录最小值下标 |
| 元素归位       | 本轮扫描结束后，交换 `list[i]` 与 `list[min_pos]`     |
| 排序轮数       | 共进行 `n-1` 轮，最后一个元素自动有序                 |
| 最好时间复杂度 | O(n²)                                                 |
| 平均时间复杂度 | O(n²)                                                 |
| 最坏时间复杂度 | O(n²)                                                 |
| 辅助空间复杂度 | O(1)                                                  |
| 是否稳定       | 不稳定，跳跃式交换可能改变相等元素的相对顺序          |



### 树形排序

树形排序，也成为锦标赛排序。是对简单选择排序的优化，简单选择排序是选定一个元素不断向后比较找到最小值或者最大值

树形排序就是将整个数组转换成一棵完全二叉树，这样每次从叶结点开始比较，能够减少一半不必要的比较，最后得到最小值或者最大值

![tournament-sort1](./media/排序算法总和/tournament-sort1.svg)

如果叶子结点个数不是偶数，则最后的元素直接进入下一层比较

这样每次都能通过这个树形图得到最小值或者最大值，然后将这个最值移除这棵树，进行下一次树形比较，类似简单选择排序进行排序

代码实现：

```c++
#include<iostream>
#include<climits>
using namespace std;

#define INF INT_MAX			//宏定义一个最大值，这个最大值用来补齐叶子结点不足2的n次幂的空位，任何数都会比这个最大值小

typedef int KeyType;

//根据输入的数组长度确定叶子结点个数，确保叶子结点个数是2的n次幂
int Get_Leaf_Count(int length)
{
	int value = 1;
	while (value < length)		//找到大于数组长度且最近的2的n次幂
	{
		value *= 2;
	}
	return value;
}

void Tree_Select_Sort(KeyType* list, int length)
{
	int leaf_count = Get_Leaf_Count(length);				//根据数组长度计算得到对应的叶子结点个数
    //根据叶子结点个数创建排序树，索引0不存储数据，索引1到leaf_count-1存储非叶子结点，索引leaf_count到2*leaf_count-1存储叶子结点
	KeyType* tree = new KeyType[2 * leaf_count];
    //根据数组初始化叶子结点，空位用最大值补齐
	for (int j = 1; j <= leaf_count; j++)
	{
		int leaf_pos = leaf_count + j - 1;					//从leaf_count-1开始复制(j初始值是1)
		if (j <= length)		tree[leaf_pos] = list[j];	//复制数组元素到叶子结点
		else    tree[leaf_pos] = INF;						//用最大值补齐空位
	}

    //逆序创建排序树，从后往前更新结点值为左右子树的最小值
	for (int k = leaf_count - 1; k > 0; k--)
	{
		int left = 2 * k;				//得到左子树
		int right = 2 * k + 1;			//得到右子树
		tree[k] = tree[left] < tree[right] ? tree[left] : tree[right];
	}

    //开始利用排序树进行排序，每次通过tree[1]得到未排序序列的最小值，然后填入到已排序序列中
	for (int i = 1; i <= length; i++)
	{
		int min_pos = 1;
		while (min_pos < leaf_count)		//向下查找这个最小值来自哪个叶子结点
		{
			if (tree[2 * min_pos] == tree[1])	min_pos = 2 * min_pos;	//跳到左子树
			else    min_pos = 2 * min_pos + 1;			//跳到右子树
		}
		list[i] = tree[min_pos];			//找到这个叶子结点，得到最小值并填入已排序序列中
		tree[min_pos] = INF;				//将这个最小值改成INF，这样就不会参与比较了

        //由于只修改了最小值为INF，所以只需要更新得到最小值的这条路径即可
		for (min_pos /= 2; min_pos > 0; min_pos /= 2)
		{
			int left = 2 * min_pos;
			int right = 2 * min_pos + 1;
			tree[min_pos] = tree[left] < tree[right] ? tree[left] : tree[right];
		}
	}

	delete[] tree;
	tree = nullptr;
}
```



### 树形排序算法评价

| 项目           | 内容                                             |
| -------------- | ------------------------------------------------ |
| 别名           | 锦标赛排序（Tournament Sort）                    |
| 核心思想       | 用完全二叉树保存比较结果，根结点始终是当前最小值 |
| 叶子结点       | 保存原始元素；不足 2 的幂时补充 `INF`            |
| 内部结点       | 保存左右孩子中的较小值                           |
| 初始建树       | 自底向上计算所有内部结点，时间 O(n)              |
| 淘汰元素       | 从根向下找到最小值叶子，将其置为 `INF`           |
| 每轮重赛代价   | O(log n)，不必重新扫描剩余元素                   |
| 最好时间复杂度 | **O(n log n)**                                   |
| 平均时间复杂度 | **O(n log n)**                                   |
| 最坏时间复杂度 | **O(n log n)**                                   |
| 辅助空间复杂度 | **O(n)**                                         |
| 是否稳定       | 不稳定                                           |



### 堆排序

堆排序是对树形排序的优化，减少了空间复杂度，常用于得到数据的top-n，即最大或最小的几个元素

堆实际是一种近似完全二叉树的结构，可以分成：

- 大根堆：父结点的权值不小于左右子树的权值，所以根结点是所有权值的最大值
- 小根堆：父结点的权值不大于左右子树的权值，所以根结点是所有权值的最小值

由于堆是一个近似完全二叉树的结构，所以可以将数组转换成堆(完全二叉树和数组一一对应的关系)

堆排序的主要思想：下面以大根堆的方式讲解

- 首先根据数组创建一个大根堆，这样数组关键字的最大值就在根结点$R_1$
- 然后将根结点和最后一个元素$Rn$交换，这样$R_1$~$R_n-1$是无序区，$Rn$是有序区
- 再将$R_1$~$R_n-1$看成一个新堆，将其调整为一个大根堆，就会在无序区中又得到一个最大值
- 重复上述操作，不断交换根结点和最后一个结点，不断调整树为大根堆

![img](./media/排序算法总和/6b8296d2edd78b26f8ae4ba47e19cfb5.gif)



### 调整大根堆

对于大根堆，这时的大根堆是交换完根结点和最后一个结点时的大根堆，所以应该从根结点开始调整(次最大值就是根结点的左右子树)，即`向下调整`

这里不是重新从下往上进行调整，而是向下调整，可以减少没必要的对未变部分的调整

如果要发生交换，那么另一边子树就没有变化，所以只用调整交换了的那边子树

代码实现：

```c++
//根据输入的待调整序列R[root...length]
void Heap_Adjust(KeyType* list, int root, int length)
{
	KeyType temp = list[root];		//先用临时变量存储根结点的数据
	int parent = root;				//记录父结点对应的索引，初始化为根结点
	for (int i = 2 * root; i <= length; i *= 2)				//只用调整修改的路径，所以i*=2
	{
		if (i < length && list[i] < list[i + 1])	i++;	//i记录的是子结点的索引，这里得到左右结点最大值对应的索引
		if (list[parent] >= list[i])	break;				//一直找到根结点大于等于左右结点的位置
		list[parent] = list[i];								//如果要调整，就将父结点的值改为子结点的值
		parent = i;					//更新父结点索引
	}
	list[parent] = temp;			//最后parent指向没有用的索引，填回根结点的值
}
```



### 创建初始大根堆

由于初始大根堆数据是相对无序的，所以要从下往上进行调整，从最后一个非叶子结点开始向上调整

代码实现：

```c++
//根据输入的待调整序列R[root...length]
void Heap_Adjust(KeyType* list, int root, int length)
{
	KeyType temp = list[root];		//先用临时变量存储根结点的数据
	int parent = root;				//记录父结点对应的索引，初始化为根结点
	for (int i = 2 * root; i <= length; i *= 2)				//只用调整修改的路径，所以i*=2
	{
		if (i < length && list[i] < list[i + 1])	i++;	//i记录的是子结点的索引，这里得到左右结点最大值对应的索引
		if (temp >= list[i])	break;				//一直找到根结点大于等于左右结点的位置
		list[parent] = list[i];						//如果要调整，就将父结点的值改为子结点的值
		parent = i;					//更新父结点索引
	}
	list[parent] = temp;			//最后parent指向没有用的索引，填回根结点的值
}

//调用调整堆函数来创建初堆
void Create_Heap(KeyType* list, int length)
{
	for (int i = length / 2; i > 0; i--)		//最后一个非叶子结点就是最后一个叶子结点的父结点，所以是length/2
	{
		Heap_Adjust(list, i, length);			//从后往前调整堆，对每个非叶子结点进行调整
	}
}
```



### 代码实现堆排序

```c++
//根据输入的待调整序列R[root...length]
void Heap_Adjust(KeyType* list, int root, int length)
{
	KeyType temp = list[root];		//先用临时变量存储根结点的数据
	int parent = root;				//记录父结点对应的索引，初始化为根结点
	for (int i = 2 * root; i <= length; i *= 2)				//只用调整修改的路径，所以i*=2
	{
		if (i < length && list[i] < list[i + 1])	i++;	//i记录的是子结点的索引，这里得到左右结点最大值对应的索引
		if (temp >= list[i])	break;				//一直找到根结点大于等于左右结点的位置
		list[parent] = list[i];						//如果要调整，就将父结点的值改为子结点的值
		parent = i;					//更新父结点索引
	}
	list[parent] = temp;			//最后parent指向没有用的索引，填回根结点的值
}

//调用调整堆函数来创建初堆
void Create_Heap(KeyType* list, int length)
{
	for (int i = length / 2; i > 0; i--)		//最后一个非叶子结点就是最后一个叶子结点的父结点，所以是length/2
	{
		Heap_Adjust(list, i, length);			//从后往前调整堆，对每个非叶子结点进行调整
	}
}

//调用创建初堆和调整堆函数进行堆排序
void Heap_Sort(KeyType* list, int length)
{
	Create_Heap(list, length);				//根据数组和数组长度创建初堆
	for (int i = length; i > 1; i--)		//由于是大根堆，所以从后往前插入元素
	{
		KeyType temp = list[i];
		list[i] = list[1];
		list[1] = temp;						//将最大值保存在数组尾部，即将根结点和尾部进行交换

		Heap_Adjust(list, 1, i-1);			//交换完后进行堆调整
	}
}
```



### 堆排序算法评价

| 项目                 | 内容                                                         |
| -------------------- | ------------------------------------------------------------ |
| 基本类型             | 选择类排序，树形选择排序的进一步优化                         |
| 核心思想             | 将数组看作完全二叉树，利用大根堆不断选出当前最大值，并依次交换到序列尾部 |
| 堆结构               | 大根堆中，每个父结点都大于等于其孩子，根结点保存当前最大值   |
| 数组下标关系         | 采用 1 基下标时，结点 `i` 的左孩子为 `2*i`，右孩子为 `2*i+1`，父结点为 `i/2` |
| 堆调整前提           | 待调整根结点的左右子树必须已经是大根堆                       |
| 停止调整条件         | 原根值 `temp` 已经大于等于较大孩子，说明找到了最终插入位置   |
| 初始建堆             | 从最后一个非叶子结点 `length/2` 开始，逆序调用 `Heap_Adjust` 直到根结点 |
| 建堆时间复杂度       | O(n)，不是 O(n log n)                                        |
| 最好时间复杂度       | O(n log n)                                                   |
| 平均时间复杂度       | O(n log n)                                                   |
| 最坏时间复杂度       | O(n log n)                                                   |
| 辅助空间复杂度       | O(1)                                                         |
| 是否稳定             | 不稳定，堆顶与末尾的跳跃式交换可能改变相等元素的相对顺序     |
| 与树形选择排序的关系 | 保留“利用树结构选择最值、沿路径调整”的思想，但将树直接映射到原数组，省去 O(n) 辅助空间 |
| 适用场景             | 适合需要稳定 O(n log n) 时间性能、同时要求 O(1) 辅助空间的排序场景 |



### 选择排序总结

| 排序方法               | 最好时间      | 最差时间      | 平均时间      | 辅助空间 | 稳定性 |
| :--------------------- | :------------ | :------------ | :------------ | :------- | :----- |
| 简单选择排序           | $O(n^{2})$    | $O(n^{2})$    | $O(n^{2})$    | $O(1)$   | 不稳定 |
| 树形排序（锦标赛排序） | $O(n\log_2n)$ | $O(n\log_2n)$ | $O(n\log_2n)$ | $O(n)$   | 不稳定 |
| 堆排序                 | $O(n\log_2n)$ | $O(n\log_2n)$ | $O(n\log_2n)$ | $O(1)$   | 不稳定 |



### 归并排序

通过归并两个或两个以上的记录`有序子序列`，逐步增加记录有序序列的长度；

常用算法：2-路归并排序算法[2-路归并排序](#2-路归并排序)



### 基本思想

归并排序的基本思想是将两个或者多个有序序列合并成一个有序序列



### 2-路归并排序

2-路归并排序就是将两个有序序列合并成一个有序序列，一般将整个数组分成左右两个子序列（左子序列多于或等于右子序列）

那么整个问题就转换成如何排序这两个子序列，然后可以按照同样的方法划分成两个子序列，一直到只有一个元素时，此时序列是有序的

所以整个归并排序可以用递归思路：每次划分出左右子序列，然后递归对这两个子序列进行排序

![img](./media/排序算法总和/bef0e90755b602a480cb722bf4b8f311.gif)



### 代码实现

2-路归并排序的实现就主要是归并操作和递归归并排序

#### 归并操作的代码实现

归并操作是将左右两个子序列，从序列头部开始，比较对应关键字的大小，将较小的关键字放到新序列的头部，依次如此进行，最后得到排好序的新序列

代码实现：

```c++
typedef int KeyType;

//根据给定的数组，左边界、右边界和中间值，将左右子序列合并成有序序列result
void Merge(KeyType* origin, KeyType* result, int left, int mid, int right)
{
	int i = left;			//左序列从left
	int j = mid + 1;		//右序列从mid+1开始
	int k = left;			//结果数组result从left开始
	while (i <= mid && j <= right)			//一直比较到有一个序列到达终点
	{
		if (origin[i] <= origin[j]) result[k++] = origin[i++];		//左边界小于或者右边界的关键字，就填入到结果数组；保证了稳定性
		else    result[k++] = origin[j++];							//否则就右边界的关键字填入结果数组
	}

    //剩下没有比较的序列就直接复制到result末尾
	while (i <= mid)	result[k++] = origin[i++];
	while (j <= right)		result[k++] = origin[j++];
}
```

#### 递归实现2-路归并排序

代码实现：

```c++
typedef int KeyType;

//根据给定的数组，左边界、右边界和中间值，将左右子序列合并成有序序列result
void Merge(KeyType* origin, KeyType* result, int left, int mid, int right)
{
	int i = left;			//左序列从left
	int j = mid + 1;		//右序列从mid+1开始
	int k = left;			//结果数组result从left开始
	while (i <= mid && j <= right)			//一直比较到有一个序列到达终点
	{
		if (origin[i] <= origin[j]) result[k++] = origin[i++];		//左边界小于或者右边界的关键字，就填入到结果数组；保证了稳定性
		else    result[k++] = origin[j++];							//否则就右边界的关键字填入结果数组
	}

    //剩下没有比较的序列就直接复制到result末尾
	while (i <= mid)	result[k++] = origin[i++];
	while (j <= right)		result[k++] = origin[j++];
}

//根据给定的数组和临时数组，进行归并排序
void Merge_Sort(KeyType* origin, KeyType* temp, int left, int right)
{
	if (left >= right)	return;					//单个元素已经有序或者是空区间，直接退出
	else
	{
		int mid = left + (right - left) / 2;	//计算得到中间值
		Merge_Sort(origin, temp, left, mid);	//递归排序左序列
		Merge_Sort(origin, temp, mid + 1, right);	//递归排序右序列
		Merge(origin, temp, left, mid, right);	//合并左右子序列到temp
		for (int i = left; i <= right; i++)		//这里将合并完的序列复制回origin，这样origin[left,right]就是有序的
		{
			origin[i] = temp[i];
		}
	}
}
```



### 具体实例

```c++
#include<iostream>
using namespace std;

typedef int KeyType;

//根据给定的数组，左边界、右边界和中间值，将左右子序列合并成有序序列result
void Merge(KeyType* origin, KeyType* result, int left, int mid, int right)
{
	int i = left;			//左序列从left
	int j = mid + 1;		//右序列从mid+1开始
	int k = left;			//结果数组result从left开始
	while (i <= mid && j <= right)			//一直比较到有一个序列到达终点
	{
		if (origin[i] <= origin[j]) result[k++] = origin[i++];		//左边界小于或者右边界的关键字，就填入到结果数组；保证了稳定性
		else    result[k++] = origin[j++];							//否则就右边界的关键字填入结果数组
	}

	//剩下没有比较的序列就直接复制到result末尾
	while (i <= mid)	result[k++] = origin[i++];
	while (j <= right)		result[k++] = origin[j++];
}

//根据给定的数组和临时数组，进行归并排序
void Merge_Sort(KeyType* origin, KeyType* temp, int left, int right)
{
	if (left >= right)	return;					//单个元素已经有序或者是空区间，直接退出
	else
	{
		int mid = left + (right - left) / 2;	//计算得到中间值
		Merge_Sort(origin, temp, left, mid);	//递归排序左序列
		Merge_Sort(origin, temp, mid + 1, right);	//递归排序右序列
		Merge(origin, temp, left, mid, right);	//合并左右子序列到temp
		for (int i = left; i <= right; i++)		//这里将合并完的序列复制回origin，这样origin[left,right]就是有序的
		{
			origin[i] = temp[i];
		}
	}
}

int main()
{
	int test[9] = { 2,3,5,6,4,10,9,14,1 };

	cout << "test: ";
	for (int i = 0; i < 9; i++)	cout << test[i] << " ";
	cout << endl;

	int temp[9] = { 0 };
	Merge_Sort(test, temp, 0, 8);

	cout << "test: ";
	for (int i = 0; i < 9; i++)	cout << test[i] << " ";
	cout << endl;
}
```

运行结果：

```bash
test: 2 3 5 6 4 10 9 14 1
test: 1 2 3 4 5 6 9 10 14
```



### 归并排序算法评价

| 属性           | 内容                                                         |
| -------------- | ------------------------------------------------------------ |
| 算法思想       | 分治：按位置均分为左右两半 → 递归排序两个子区间 → `Merge` 合并两个有序序列 |
| 最好时间复杂度 | O(n log n)：每层合并 O(n)，共 log n 层                       |
| 平均时间复杂度 | **O(n log n)**&#8203;                                        |
| 最坏时间复杂度 | **O(n log n)**&#8203;：不依赖初始序列，有序/逆序同价，无退化 |
| 空间复杂度     | **O(n)**&#8203;：需要等长辅助数组 `temp`；递归栈 O(log n) 可忽略 |
| 稳定性         | **稳定**：合并时 `origin[i] <= origin[j]` 取左边，相等元素相对顺序不变 |
| 适用数据结构   | 数组（顺序存储、下标访问）、链表（链表归并可做到 O(1) 额外空间） |
| 关键动作       | `Merge`：两段各一个指针，比较取小者；某段走完后剩余部分直接复制 |



### 归并排序链表

链表不同于数组，数组可以直接计算得到中点，但是链表得到中点就要用到快慢指针，不过链表只需要指针操作即可，不需要额外的临时数组或者链表

同样先实现合并操作：

```c++
//根据给定两个左右链表的头指针，合并成一个有序链表
Node* Merge(Node* left, Node* right)
{
	if (!left)	return right;
	if (!right)	return left;
	Node* i = left;			//i从左链表出发
	Node* j = right;		//j从右链表出发
	Node temp{};			//设置一个头结点(局部变量)，暂时存储空数据，用于指针最后有序链表的首结点
	Node* tail = &temp;		//tail先指向头结点
	while (i && j)			//一直到有一个链表到达尾部
	{
		if (i->data <= j->data)		//左链表结点比右链表结点小或者相等
		{
			tail->next = i;			//将i结点纳入有序链表
			i = i->next;			//i更新成下一个结点
			tail = tail->next;		//tail更新成下一个结点
		}
		else						//右链表结点比左链表结点小
		{
			tail->next = j;			//将j结点纳入有序链表
			j = j->next;			//j更新为下一个结点
			tail = tail->next;		//tail更新为下一个结点
		}
	}
	tail->next = i ? i : j;			//如果i链表还有数据，则直接复制给tail；否则复制j链表给tail

	return temp.next;				//返回有序链表的头指针
}
```

#### 递归实现归并排序链表

和线性表归并排序类似，先找到中点，然后递归排序左右链表；从合并操作知道，循环结束条件是结点为空

所以找到链表中点时，要将链表分隔成两个新链表，然后进行递归操作

<mark>如果链表长度是偶数，这里找中点要选择找偏左中点，因为如果链表只有两个结点，选择偏左结点才能划分成两个新链表，否则不会进行操作</mark>

代码实现：

```c++
//根据给定两个左右链表的头指针，合并成一个有序链表
Node* Merge(Node* left, Node* right)
{
	if (!left)	return right;
	if (!right)	return left;
	Node* i = left;			//i从左链表出发
	Node* j = right;		//j从右链表出发
	Node temp{};			//设置一个头结点(局部变量)，暂时存储空数据，用于指针最后有序链表的首结点
	Node* tail = &temp;		//tail先指向头结点
	while (i && j)			//一直到有一个链表到达尾部
	{
		if (i->data <= j->data)		//左链表结点比右链表结点小或者相等
		{
			tail->next = i;			//将i结点纳入有序链表
			i = i->next;			//i更新成下一个结点
			tail = tail->next;		//tail更新成下一个结点
		}
		else						//右链表结点比左链表结点小
		{
			tail->next = j;			//将j结点纳入有序链表
			j = j->next;			//j更新为下一个结点
			tail = tail->next;		//tail更新为下一个结点
		}
	}
	tail->next = i ? i : j;			//如果i链表还有数据，则直接复制给tail；否则复制j链表给tail

	return temp.next;				//返回有序链表的头指针
}

//递归调用实现归并排序链表
Node* Merge_Sort(Node* head)
{
	if (!head || !head->next)	return head;		//如果链表为空，则返回空指针；如果链表只有一个结点，则已经有序，返回结点指针
    
    //快慢指针查找链表的中点(或者偏左中点)
	Node* slow = head;				//slow初始化为头指针
	Node* fast = head;				//fast初始化为头指针
	while (fast->next && fast->next->next)			//如果链表长度是奇数则会到达链表尾部；如果链表长度是偶数则会到达链表尾部前一个位置
	{
		slow = slow->next;			//slow向后走一步
		fast = fast->next->next;	//fast向后走两步
	}
	Node* right = slow->next;		//得到右链表的头指针
	slow->next = nullptr;			//划分成两个新链表：左右链表

	Node* l = Merge_Sort(head);		//递归排序左链表
	Node* r = Merge_Sort(right);	//递归排序右链表
	return Merge(l, r);				//将左右链表合并，返回合并后的有序链表的头指针
}
```



### 归并排序链表算法评价

| 属性           | 内容                                                         |
| -------------- | ------------------------------------------------------------ |
| 算法思想       | 分治：快慢指针找偏左中点并断开 → 递归排序两条子链 → `Merge` 按值串联成一条有序链 |
| 最好时间复杂度 | O(n log n)：每层找中点 O(n/2) + 合并 O(n)，共 log n 层       |
| 平均时间复杂度 | **O(n log n)**&#8203;                                        |
| 最坏时间复杂度 | **O(n log n)**&#8203;：按位置对半切，不依赖初始序列，有序/逆序同价，无退化 |
| 空间复杂度     | **O(log n)**&#8203;：只有递归栈，无辅助数组；`Merge` 内哨兵与游标均为 O(1) |
| 稳定性         | **稳定**：合并时 `i->data <= j->data` 取左链，相等元素相对顺序不变 |
| 适用数据结构   | 链表（顺序扫描 + 改指针即可；数组版需 O(n) 辅助数组）        |
| 关键动作       | 切：偏左中点 `right = slow->next; slow->next = nullptr;`；合：两游标 + 哨兵 `tail`，剩余整段一次挂上 |



### 一维前缀和

简单理解就是数组前n项的和，假设索引i存储值为i的个数，那么计算前缀和后，索引i存储的就是小于等于i的值的个数



### 计数排序

计数排序的基本思想类似于哈希查找，先统计相同元素的个数，这里统计的实现是用数组下标和元素关键字形成映射关系，这样利用数组下标关系可以初步排序

为了保证排序的稳定性，这里就要计算前缀和，可以得到小于等于索引值的最大右边界，然后从原序列从后往前回填

<mark>因为计算前缀和得到的是右边界，为了保证稳定性，所以从后往前就可以从右边界回填，这样前后关系不变</mark>

![counting_sort](./media/排序算法总和/counting_sort.gif)



### 代码实现

这里的实现要求数组元素都是非负整数，并且大小不超过数组长度

```c++
typedef int KeyType;

//根据给定的数组进行计数排序
void Count_Sort(KeyType* list, int length)
{
	if (!list || length <= 1)	return;			//如果数组为空或者长度小于等于1，则直接退出
	
	for (int i = 0; i < length; i++)
	{
		if (list[i] < 0 || list[i] >= length)	//要求数组元素是非负整数，并且大小小于数组长度
		{
			cout << "不符合要求，无法进行计数排序" << endl;
			return;
		}
	}

	int* count = new int[length] {0};			//创建计数数组，统计元素个数，初始化为0
	int* result = new int[length] {0};			//创建结果数组，存放排序后的结果

    //统计元素个数
	for (int i = 0; i < length; i++)
	{
		count[list[i]]++;
	}

    //计算前缀和
	for (int i = 0; i < length - 1; i++)
	{
		count[i + 1] += count[i];
	}

    //根据前缀和，从后往前回填元素到结果数组
	for (int i = length - 1; i >= 0; i--)
	{
		int pos = count[list[i]] - 1;			//前缀和是元素在数组的右边界，所以索引是前缀和减一
		result[pos] = list[i];
		count[list[i]]--;						//回填后，前缀和要减一，即右边界左移一位
	}

    //将结果数组复制回给定数组
	for (int i = 0; i < length; i++)
	{
		list[i] = result[i];
	}

    //销毁申请的动态内存
	delete[] result;
	delete[] count;
}
```



### 适用范围拓展

不一定要求数组元素是非负整数，可以得到最小值，然后设置映射函数：key+abs(min)，整体偏移，这样关键字就符合数组下标要求

但是这样最小值可能很大，使得整个数组也很大，也不是特别好用



### 计数排序算法评价

| 属性           | 内容                                                         |
| -------------- | ------------------------------------------------------------ |
| 算法思想       | 非比较排序：以**值为下标**统计每个值出现次数 → 前缀和把计数变成落点 → 倒序回填到输出数组 |
| 最好时间复杂度 | O(n + k)：k 为值域跨度 max−min+1                             |
| 平均时间复杂度 | **O(n + k)**&#8203;                                          |
| 最坏时间复杂度 | **O(n + k)**&#8203;：与初始顺序无关，没有退化情况            |
| 空间复杂度     | **O(n + k)**&#8203;：计数数组 cnt[k] + 输出数组 out[n]，非原地 |
| 稳定性         | **稳定**：倒序回填配合 `--cnt[值]` 从区间末尾往前填，相等元素相对次序不变 |
| 适用数据结构   | 数组（需下标随机访问，下标即值）；**不适用链表**             |
| 适用条件       | 键必须是**整数**且值域跨度 k 有限；`k` 不能远大于 `n`（否则 O(k) 爆炸） |
| 关键动作       | ① `++cnt[a[i]-mn]` 统计 ② `cnt[v]+=cnt[v-1]` 前缀和 ③ `out[--cnt[a[i]-mn]]=a[i]` 倒序回填 |



### 基数排序

基数排序和计数排序的算法思想类似，都没有采用元素比较的方式

基数排序通过排序关键字的相同位数之间的值，先初步排序相同位数的关键字，然后继续排序下一位，这样就可以一直排序到最大的位数

如果是从第 1![1](data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7) 关键字到第 𝑘![k](data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7) 关键字顺序进行比较，则该基数排序称为 MSD（Most Significant Digit first）基数排序；

如果是从第 𝑘![k](data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7) 关键字到第 1![1](data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7) 关键字顺序进行比较，则该基数排序称为 LSD（Least Significant Digit first)基数排序．



### 基数排序整数

这里采用LSD计数排序，即从个位开始往高位进行排序

比较个位时，个位数就会排好序，更新得到一个新数组

比较十位时，个位数就会都到0号桶，此时个位有序，然后十位数也会按顺序排好，再次更新数组

依次下去，一直到最大值的位数为止

![radix_sort](./media/排序算法总和/radix_sort.gif)



### 代码实现

这里要求数组元素为非负整数，将每个桶看成数组的一块区间（注意要保证桶内的顺序不变）

```c++
typedef int KeyType;

//根据输入的数组和数组长度进行基数排序
void Radix_Sort(KeyType* list, int length)
{
	if (!list || length <= 1)	return;		//如果数组为空或者长度小于等于1，则直接退出

	KeyType max_key = list[0];				//记录最大关键字，初始化为第一个关键字
	for (int i = 0; i < length; i++)
	{
		if (list[i] < 0)			//如果数组元素是负数，则直接退出
		{
			cout << "数组元素不符合要求，无法进行基数排序" << endl;
			return;
		}
		if (list[i] > max_key)	max_key = list[i];		//如果有更大的关键字，则更新max_key
	}

	KeyType* result = new KeyType[length];		//存放每个位数排序后的数组
	for (long long exp = 1; exp <= max_key; exp *= 10)		//从个位开始一直到最大值的位数
	{
		int count[10] = { 0 };			//统计该位值，0~9进行统计

		for (int i = 0; i < length; i++)
		{
			int count_pos = (list[i] / exp) % 10;		//计算该位的数值，先除以exp，然后再取个位(%10)
			count[count_pos]++;			//类似计数排序，用数组索引表示这个数值(0~9)
		}

		for (int i = 0; i < 9; i++)			//计算前缀和，总共10个元素，所以从0到8
		{
			count[i + 1] += count[i];
		}

        //从后往前回填到结果数组
		for (int i = length-1; i >= 0; i--)
		{
			int bit = (list[i] / exp) % 10;		//计算该位的数值
			int key_pos = count[bit] - 1;		//类似计数排序，得到右边界，减一得到下标
			result[key_pos] = list[i];			//写入结果数组
			count[bit]--;						//前缀和减一，即右边界左移
		}

		for (int i = 0; i < length; i++)		//将结果值写回原数组，进行下一次排序
		{
			list[i] = result[i];
		}

	}
    
    //销毁申请的动态内存
	delete[] result;		
}
```



### 用256基数优化

用256作基数主要用到二进制的移位运算，每次右移八位，比较这八位二进制组成的大小

这样可以减少循环的轮数，但是每次要设置256个桶，相当于用空间换时间

代码实现：

```c++
typedef int KeyType;

//根据输入的数组和数组长度进行基数排序
void Radix_Sort(KeyType* list, int length)
{
	if (!list || length <= 1)	return;		//如果数组为空或者长度小于等于1，则直接退出

	KeyType max_key = list[0];				//记录最大关键字，初始化为第一个关键字
	for (int i = 0; i < length; i++)
	{
		if (list[i] < 0)			//如果数组元素是负数，则直接退出
		{
			cout << "数组元素不符合要求，无法进行基数排序" << endl;
			return;
		}
		if (list[i] > max_key)	max_key = list[i];		//如果有更大的关键字，则更新max_key
	}
    
	KeyType* result = new KeyType[length];		//创建临时数组，存储一次计数排序后的结果
    //shift是右移的位数，这里是int类型，所以shift不能超过32; 循环的终止条件是最大关键字右移后结果是0，此时已经排序结束; shift每轮加8
    for (int shift = 0; shift < 32 && (max_key >> shift) != 0; shift += 8)	
	{
		int count[256] = { 0 };				//创建统计数组
		for (int i = 0; i < length; i++)
		{
			int count_pos = (list[i] >> shift) & 0xFF;		//每次右移shift位，然后取最后8位，得到这八位得到的值
			count[count_pos]++;				//更新统计数组
		}

        //计算前缀和
		for (int i = 0; i < 255; i++)
		{
			count[i + 1] += count[i];
		}

        //从后往前回填关键字到结果数组
		for (int i = length - 1; i >= 0; i--)
		{
			int bit = (list[i] >> shift) & 0xFF;
			int pos = count[bit] - 1;		//同样地，前缀和是关键字的最大右边界，所以减一得到对应的索引
			result[pos] = list[i];			//写入结果数组
			count[bit]--;					//前缀和减一，即右边界左移
		}

        //将数组写回原数组，进行下一轮排序
		for (int i = 0; i < length; i++)
		{
			list[i] = result[i];
		}
	}
    
    //销毁申请的动态内存
	delete[] result;
}
    
```



### 基数排序算法评价

| 属性           | 内容                                                         |
| -------------- | ------------------------------------------------------------ |
| 算法思想       | 按位拆分（LSD 低位优先）：对每一位做一趟**稳定计数排序**（统计 → 前缀和 → 倒序回填），从个位到最高位逐趟重复 |
| 最好时间复杂度 | O(d·(n + r))：d 为最大值的位数，r 为基数（十进制 r = 10）    |
| 平均时间复杂度 | **O(d·(n + r))**&#8203;                                      |
| 最坏时间复杂度 | **O(d·(n + r))**&#8203;：与初始顺序无关，无退化              |
| 空间复杂度     | **O(n + r)**&#8203;：输出缓冲 result[n] + 桶表 count[r]，非原地 |
| 稳定性         | **稳定**：每趟倒序回填 + `count[bit]--` 从区间末尾往前填；低位排好的次序靠每趟稳定传到高位 |
| 适用数据结构   | 数组（顺序存储、按键取位）；定长字符串/记录可按位拆分的键    |
| 适用条件       | 键须可分解为固定进制的“位”（非负整数、定长串）；负数可偏移或翻转符号位 |
| 趟数           | d = 最大值的位数（`int` 十进制最多 10 趟；按字节 r=256 时最多 4 趟） |
| 关键动作       | ① `count[(a[i]/exp)%10]++` 统计当前位 ② `count[d]+=count[d-1]` 前缀和 ③ 倒序 `result[--count[(a[i]/exp)%10]]=a[i]` ④ 整段拷回 |



### 参考资料

[排序简介 - OI Wiki](https://oi-wiki.org/basic/sort-intro/)

[十大经典排序算法（动图演示） - 一像素 - 博客园](https://www.cnblogs.com/onepixel/p/7674659.html)

[【数据结构】八大排序(超详解+附动图+源码)-CSDN博客](https://blog.csdn.net/Edward_Asia/article/details/121419975)