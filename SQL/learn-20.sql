/*case:指定した条件に応じて異なる値を返す*/
select name,salary,
    case
        when salary >= 500000 then '高給与'
        when salary >= 300000 then '標準給与'
        else '低給与'
    end as salary_rank
/*salaryをsalary_rank(高給与,標準給与,低給与)に分類して返す*/
/*条件の範囲が狭いものから順番に記述すること*/
from employees;
/*whereとの組み合わせ*/
where 
    case
        when salary >= 500000 then '高給与'
        when salary >= 300000 then '標準給与'
        else '低給与'
    end = '高給与';
/*以下のように済む*/
select name,salary
from employees
where salary >= 500000;

/*集計関数との組み合わせ*/
select
    count(
        case 
            when salary >= 500000 then 1
        end
    ) as high_salary_count
    /*sumの場合*/
    sum(
        case
            when salary >= 500000 then salary
            else 0
        end
    ) as total_salary
from employees;

/*以下２種類がある
検索式(条件を指定)
case
    when salary >= 500000 then '高給与'
    when salary >= 300000 then '標準給与'
    else '低給与'
end
単純式(値を比較する)
case department_id
    when 1 then '営業'
    when 2 then '開発'
    when 3 then '総務'
    else 'その他'
end
*/

/*演習１*/
select name,salary,
    case
        when salary >= 500000 then '高給与'
        when salary >= 300000 then '標準給与'
        else '低給与'
    end as salary_rank;
from employees;

/*演習2*/
select name,department_id,
    case 
        when 1 then '営業'
        when 2 then '開発'
        when 3 then '総務'
        else 'その他'
    end as department_name
from employees;

/*演習3*/
select name,age,
    case 
        when age >= 40 then 'ベテラン'
        when age >= 30 then '中堅'
        else '若手'
    end as age_rank
from employees;

/*演習4*/
select 
    count(
        case 
            when salary >= 500000 then 1
        end
    ) as high_salary_count
from employees;

/*演習5*/
select 
    sum(
        case
            when department_id = 1 then salary
            else 0
        end
    ) as sales_salary_total,

    sum(
        case
            when department_id = 2 then salary
            else 0
        end
    )as development_salary_total
from employees;

