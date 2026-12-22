---
title: "排序算法-线性表的查找-学习笔记"
description: "记录学习的查找算法-线性表的查找"
slug: "search-note"
date: 2026-12-22
categories:
  - 算法
tags:
  - 算法
image: "cover.webp"
customToc:
  - title: "查找的基本概念"
    anchor: "#查找表"
  - title: "顺序查找"
    anchor: "#顺序查找"
  - title: "二分查找"
    anchor: "#二分查找"
  - title: "插值查找"
    anchor: "#插值查找"
  - title: "斐波那契查找"
    anchor: "#斐波那契查找"

---



### 目录

- [查找的基本概念](#查找表)
- [顺序查找](#顺序查找)
- [二分查找](#二分查找)
- [插值查找](#插值查找)
- [斐波那契查找](#斐波那契查找)



### 查找表

查找表是由同一类型的数据元素构成的集合，可以是线性表、树或者图等数据结构

可以分为静态查找表和动态查找表：

- 静态查找表：只搜索关键字
- 动态查找表：搜索关键字的同时，对查找进行修改，如插入元素或删除元素



### 关键字

关键字分为主关键字和次关键字：

- 主关键字：能够唯一标识数据项的某一个元素的值
- 次关键字：能够标识数据项中某一块元素的值



### 查找

查找指根据给定的值，在查找表中确定与给定值相同的关键字所对应的元素值。

若找到该关键字，说明查找成功；否则，说明查找失败



### 平均查找长度

指要和给定值比较的关键字的个数的期望值

![image-20261110103602341](./media/查找总结/image-20261110103602341.png)



### 顺序查找

1.  从表的一端(开头或结尾)开始查找
2.  逐一将关键字与给定值进行比较
3.  如果找到匹配的关键字，说明查找成功
4.  如果扫描整个查找表都没有找到匹配的关键字，说明查找失败



### 无监视哨的顺序查找

这里设置索引0不存储数据

代码实现：

```C++
int Search(SSTable T, KeyType key)
{
    for(int i = 1;i<=length;i++)
    {
        if(T[i] == key)		return i;		//找到就返回索引
    }
    return 0;			//没有查到就返回0
}
```



### 时间复杂度分析

每个元素匹配的概率是$\frac{1}{n}$，查找成功时，查找每个元素需要比较i次，所以是$\frac{1}{n}·(1+2+……+n) = \frac{n+1}{2}$

查找失败时，需要比较n次

所以时间复杂度是$O(n)$



### 设置监视哨的顺序查找

同样设置索引0不存储数据，但是存储给定值，作为一个监视哨

代码实现：

```c++
int Sentry_Search(SSTable T, KeyType key)
{
    for(int i = length;T[i]!=key;i--)
    return i;
}
```

```c++
int Sentry_Search(SSTable T, KeyType key)
{
    for(int i = length;i--)
    {
        if(T[i] == key)		return i;
    }
}
```

如果查找成功，就会返回索引，否则就返回0

这样减少了n次比较，来确定循环终点，实际带来的效率提高非常明显



### 二分查找

前提条件：

1.  查找表是通过顺序表形式存储，因为要通过索引值计算来得到中间值
2.  数据在查找表中的排列的有序的，从小到大或者从大到小



### 算法思路

假设数据从小到大排列

先计算中间索引值，得到这个中间值，并与给定值比较：

- 如果等于中间值，查找成功

- 如果小于中间值，由于有序，所以目标值在左半部分，更新右边界为mid-1
- 如果大于中间值，所以目标值在右半部分，更新左边界为mid+1

依次重复计算，如果最后左边界大于右边界，说明查找失败

<mark>查找失败时，low左边的关键字比目标关键字小，high右边的关键字比目标关键字大</mark>



### 代码实现

这里设置索引0不存储数据

```c++
int Binary_Search(SSTable T, KeyType key)
{
    int low = 1;				//初始化左边界
    int high = length;			//初始化右边界
    int mid;					//初始化中间值
    while(low <= high)			//如果左边界大于右边界，则循环结束，这里左边界可以等于右边界
    {
        mid = low + (high - low) / 2;		//计算中间值，注意：为了防止整数溢出，所以分开计算
        if(T[mid] == key)	return key;		//查找成功
        else if (T[mid] > key)	low = mid + 1;		//更新左边界
        else	high = mid - 1;						//更新右边界
    }
    return 0;				//查找失败，返回0
}
```

注意点：

1.  循环终点是：low>high
2.  low+high的结果可能会超过int上限，发生整数溢出，所以分开计算：low+(high-low)/2，结果是一样的



### 时间复杂度分析

每次查找都会丢弃另一半部分，所以类似于二叉树，每次只取依次子树，最后的搜索次数就是结点的路径长度，最差是树高，即$\log_2{n}$

<mark>所以时间复杂度是$\log_2{n}$</mark>



### 二分查找的应用

### 查找关键字第一次出现的位置

在给定的有序数组中，查找关键字第一次出现的位置，如果找到关键字，就要查找左区间是否还有该关键字，所以先记录这个索引，然后high=mid-1，继续二分查找

剩下的操作和正常二分查找相同

代码实现：

```c++
//用二分查找寻找关键字第一次出现的位置，返回对应的索引
int Binary_Search_First(const KeyType* list, int length, KeyType target)
{
	int low = 0;
	int high = length - 1;
	int mid;
    int result = -1;			//初始化为-1，如果没找到，就返回-1
	while (low <= high)
	{
		mid = low + (high - low) / 2;
		if (target > list[mid])	low = mid + 1;
		else if (target < list[mid])	high = mid - 1;
		else
		{
			result = mid;			//记录当前索引
			high = mid - 1;			//继续查找左区间
		}
	}
	return result;
}
```

<mark>查找失败时，low左边的关键字比目标关键字小，high右边的关键字等于或者大于目标关键字</mark>



### 查找关键字最后一次出现的位置

和查找第一次出现的位置类似，如果找到关键字，就查找右区间是否还有该关键字，所以先记录索引，然后low=mid+1，继续二分查找

代码实现：

```c++
//用二分查找寻找关键字最后一次出现的位置，返回对应的索引
int Binary_Search_Last(const KeyType* list, int length, KeyType target)
{
	int low = 0;
	int high = length - 1;
	int mid;
    int result = -1;
	while (low <= high)
	{
		mid = low + (high - low) / 2;
		if (target > list[mid])	low = mid + 1;
		else if (target < list[mid])	high = mid - 1;
		else
		{
			result = mid;			//记录当前索引
			low = mid + 1;			//查找右区间
		}
	}
	return result;
}
```

<mark>查找失败时，low左边的关键字等于或者小于目标关键字，high右边的关键字比目标关键字大</mark>



### 插值查找

### 插值查找的主要思想

类似于二分查找，插值查找同样要求有序排列，比较分界点的关键字的大小，然后进一步缩小查找区间，只是计算分界点的公式不同

插值查找主要是利用区间的左右两个顶点构成的直线，从而进行一个线性的估计，大致推测目标关键字的位置



### 公式推导

假设区间左右边界对应索引：low和high，对应关键字是[low]和[high]

则可以确定一条直线，计算斜率：$k = \frac{[high]-[low]}{high-low}$

得到直线：$y = \frac{[high]-[low]}{high-low}·(x-low)+[low]$

现在目标关键字是[target]，带入直线公式，可以线性估计关键字的索引位置target：

$[target] = \frac{[high]-[low]}{high-low}·(target-low)+[low]$

->$[target]-[low] = \frac{[high]-[low]}{high-low}·(target-low)$

-> $\frac{[target]-[low]}{(target-low)} = \frac{[high]-[low]}{high-low}$

-> $target = low+\frac{(high-low)}{[high]-[low]}·([taregt]-[low])$

这样就计算出线性估计点，然后类似二分查找来缩小区间



### 适用范围

- 数据有序排列
- <mark>数据分布比较均匀</mark>

插值查找计算分界点使用两个端点构成的直线，如果数据均匀分布，则数据就靠近这条直线，查找效率会很高

如果数据分布不均匀，则查找效率就会非常低



### 时间、空间复杂度分析

| 情况 | 复杂度           | 条件                                                       |
| :--- | :--------------- | :--------------------------------------------------------- |
| 最好 | **O(1)**         | 第一次插值就命中（如查的元素正好在按比例估计的位置）       |
| 平均 | **O(log log n)** | 元素**均匀分布**（或近似均匀）                             |
| 最坏 | **O(n)**         | 分布极端不均（如 `{1,2,3,...,n-1, 10⁹}` 这类指数增长序列） |

空间复杂度：O(1)



### 代码实现

查找成功就返回索引值，查找失败就返回-1

```c++
typedef int KeyType;

struct KeyArray
{
	KeyType * base;
  	int length;
};

int Insert_Search(KeyArray list, KeyType target)
{
    if(list.length == 0 || list.base == nullptr)				//查找表为空，则查找失败，返回-1
        return -1;
    
    int length = list.length;
    int low = 0;			//初始化左边界
    int high = length - 1;	//初始化右边界
    long long index;
    while(low <= high && target >= list.base[low] && target <= list.base[high])		//target的值必须在直线中，即在([low], [high])区间里
    {
        if(list.base[low] == list.base[high])			//如果连续区间值都相等，比较是否target等于这个值，相等就返回最小索引值，否则返回-1
            return (list.base[low] == target)?low:-1;		//排除后面，计算时分母为零的情况
            
        double ratio = (double)(target - list.base[low]) / (double)(list.base[high] - list.base[low]);	//先计算除法
        index = low + (long long)(ratio * (high - low));		//再计算乘法，既防止溢出，也防止除法的精度丢失
        if (target > list.base[index])			//缩小到右区间，更新low
            low = index + 1;
        else if (target < list.base[index])    	//缩小到左区间，更新high
            high = index - 1;
        else	return index;		//查找成功，返回索引
    }
    return -1;		//查找失败，返回-1
}
```



### 代码实现的问题

- 循环的终止条件是low>high，或者target不在([low], [high])范围内（如果不在，计算的index可能为负数）
- 每次都要判断target是否在([low], [high])范围内
- 计算target时，先计算除法，用double型接收，防止丢失精度，比如变成0
- 再计算乘法，用long long接收，防止整数溢出



### 具体实现示例

```c++
#include<iostream>

typedef int KeyType;

struct KeyArray
{
    KeyType* base;
    int length;
};

int Insert_Search(KeyArray list, KeyType target)
{
    if (list.length == 0 || list.base == nullptr)				//查找表为空，则查找失败，返回-1
        return -1;

    int length = list.length;
    int low = 0;			//初始化左边界
    int high = length - 1;	//初始化右边界
    int index;
    while (low <= high && target >= list.base[low] && target <= list.base[high])		//target的值必须在直线中，即在([low], [high])区间里
    {
        if (list.base[low] == list.base[high])			//如果连续区间值都相等，比较是否target等于这个值，相等就返回最小索引值，否则返回-1
            return (list.base[low] == target) ? low : -1;		//排除后面，计算时分母为零的情况

        double ratio = (double)(target - list.base[low]) / (double)(list.base[high] - list.base[low]);	//先计算除法
        index = low + (long long)(ratio * (high - low));		//再计算乘法，既防止溢出，也防止除法的精度丢失
        if (target > list.base[index])	low = index + 1;		//缩小到右区间，更新low
        else if (target < list.base[index])    high = index - 1;	//缩小到左区间，更新high
        else	return index;		//查找成功，返回索引
    }
    return -1;		//查找失败，返回-1
}

void Destroy_KeyArray(KeyArray& list)
{
    if (list.base == nullptr)   return;
    else
    {
        delete[] list.base;
        list.base = nullptr;
        list.length = 0;
    }
}

int main()
{
    KeyArray list;
    list.base = new KeyType[10]{1, 2, 3, 4, 5, 6, 7, 8, 9, 10};
    list.length = 10;

    int result = Insert_Search(list, 5);
    if (result != -1)
        std::cout << "查找成功，下标是: " << result << std::endl;
    else
        std::cout << "查找失败" << std::endl;
    Destroy_KeyArray(list);
}
```



### 斐波那契查找

### 斐波那契查找的主要思想

斐波那契查找类似于二分查找，只是计算分界点的方式不同

主要思想是将查找表的长度设置为一个斐波那契数-1，记为F(n)-1

然后这样可以将整个查找表分成3个部分：长度为F(n-1)-1的左半部分，中间的分界点，长度为F(n-2)-1的右半部分

![image-20261117120433765](./media/查找总结/image-20261117120433765.png)

通过比较分界点的关键字，就可以按黄金比例缩小查找区间，然后按同样的方法划分区间、缩小区间



### 逻辑虚拟数组

这里要求查找表长度为F(n)-1，实际实现可以用最后一个元素来填充，但是这样会增加空间复杂度

所以采用逻辑上假定长度为F(n)-1，具体实现是将超过查找表长度的索引钳制为最大索引值，这样就不会有数组越界问题



### 适用范围

- 查找表有序排列
- 除法难以计算，二分查找不好实现时，可以采用斐波那契查找



### 时间、空间复杂度分析

| 维度     | 钳制法                          |
| :------- | :------------------------------ |
| 时间     | O(log n)                        |
| 额外空间 | O(log n)（滚动变量可降到 O(1)） |



### 代码实现

首先要构建一个斐波那契数数组，然后找到适合的斐波那契数作为长度，由于长度不确定，所以用向量来存储斐波那契数

然后再比较分界点大小，不断缩小区间，再次选择合适的斐波那契数

```c++
#include<vector>
using std::vector;
typedef int KeyType;

struct KeyArray
{
    KeyType* base;
    int length;
};

int Fib_Search(KeyArray list, KeyType target)
{
    if (list.length == 0 || list.base == nullptr)		//查找表为空，则查找失败，返回-1
        return -1;

    int orilength = list.length;			//记录查找的初始长度

    vector<int> fib_array(2, 1);			//初始化斐波那契数数组，初始化为(1, 1)
    int fib_index = 1;
    while (orilength > fib_array[fib_index] - 1)		//一边创建斐波那契数数组，一边寻找合适的斐波那契数
    {
        fib_index++;			//更新fib_index
        if(fib_index == fib_array.size())			//等要增加新的斐波那契数时，再添加
        	fib_array.push_back(fib_array[fib_index - 1] + fib_array[fib_index - 2]);	//计算下一个斐波那契数
    }
    //最后找到的斐波那契数: orilenght <= fib_array[n]-1

    int low = 0;					//初始化左边界
    int high = orilength - 1;		//初始化右边界
    int mid, index;					//声明分界点和钳制后索引
    while (low <= high)
    {
        mid = low + fib_array[fib_index-1] - 1;		//计算找到分界点，此时fib_index存储的斐波那契数数组的长度，所以要减一
        index = (mid >= orilength) ? orilength - 1 : mid;	//如果超过查找表的长度，就钳制为最大索引；否则就保留原值
        if (target > list.base[index])			//缩小到右边界
        {
            low = mid + 1;		//更新左边界
            fib_index -= 2;		//更新斐波那契数索引，右边界长度是F(n-2)，所以要减二
        }
        else if (target < list.base[index])
        {
            high = mid - 1;		//更新右边界
            fib_index -= 1;		//更新斐波那契数索引，左边界长度是F(n-1)，所以要减一
        }
        else
            return index;		//查找成功，返回索引
    }
    return -1;				//查找失败，返回-1
}
```



### 实现注意事项

- 这里斐波那契数数组长度不确定，所以采用向量存储
- 找到的斐波那契数的条件：orilenght <= fib_array[n]-1
- 查找的循环在low<=high前，`fib_index是不会越界的`
- <mark>mid是计算得到的分界点: low + fib_array[k] - 1，index是钳制后的索引</mark>
- <mark>左边界长度是fib_array[k-1]，所以fib_index减1；右边界长度是fib_array[k-2]，所以fib_index减2</mark>
- <mark>更新左右边界时，用的是mid，保持之前的黄金比例切割，实际用index不会报错，只是会增加比较轮数</mark>



### 具体实现示例

```c++
#include<iostream>
#include<vector>
using std::vector;
typedef int KeyType;

struct KeyArray
{
    KeyType* base;
    int length;
};

int Fib_Search(KeyArray list, KeyType target)
{
    if (list.length == 0 || list.base == nullptr)		//查找表为空，则查找失败，返回-1
        return -1;

    int orilength = list.length;			//记录查找的初始长度

    vector<int> fib_array(2, 1);			//初始化斐波那契数数组，初始化为(1, 1)
    int fib_index = 1;
    while (orilength > fib_array[fib_index] - 1)		//一边创建斐波那契数数组，一边寻找合适的斐波那契数
    {
        fib_index++;
        if (fib_index == fib_array.size())			//等要增加新的斐波那契数时，再添加
            fib_array.push_back(fib_array[fib_index - 1] + fib_array[fib_index - 2]);	//计算下一个斐波那契数
    }
    //最后找到的斐波那契数: orilenght <= fib_array[n]-1

    int low = 0;					//初始化左边界
    int high = orilength - 1;		//初始化右边界
    int mid, index;					//声明分界点和钳制后索引
    while (low <= high)
    {
        mid = low + fib_array[fib_index - 1] - 1;		//计算找到分界点，此时fib_index存储的斐波那契数数组的长度，所以要减一
        index = (mid >= orilength) ? orilength - 1 : mid;	//如果超过查找表的长度，就钳制为最大索引；否则就保留原值
        if (target > list.base[index])			//缩小到右边界
        {
            low = mid + 1;		//更新左边界
            fib_index -= 2;		//更新斐波那契数索引，右边界长度是F(n-2)，所以要减二
        }
        else if (target < list.base[index])
        {
            high = mid - 1;		//更新右边界
            fib_index -= 1;		//更新斐波那契数索引，左边界长度是F(n-1)，所以要减一
        }
        else
            return index;		//查找成功，返回索引
    }
    return -1;				//查找失败，返回-1
}

void Destroy_KeyArray(KeyArray& list)
{
    if (list.base == nullptr)   return;
    else
    {
        delete[] list.base;
        list.base = nullptr;
        list.length = 0;
    }
}

int main()
{
    KeyArray list;
    list.base = new KeyType[10]{ 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 };
    list.length = 10;

    int result = Fib_Search(list, 5);
    if (result != -1)
        std::cout << "查找成功，下标是: " << result << std::endl;
    else
        std::cout << "查找失败" << std::endl;

    Destroy_KeyArray(list);
}
```

