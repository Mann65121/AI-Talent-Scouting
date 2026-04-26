# Sample Inputs and Outputs

## Example 1: Senior Backend Engineer

### Input JD

```text
We are hiring a Senior Backend Engineer to join our growing FinTech team in Bangalore.
Role: Senior Backend Engineer
Experience Required: 5-8 years
Required Skills:

Node.js or Python (5+ years of backend development)
PostgreSQL, Redis (database design and optimization)
AWS (EC2, Lambda, RDS, S3)
RESTful API design and microservices architecture
Strong understanding of system design and scalability

Preferred Skills:

GraphQL
Apache Kafka or RabbitMQ
Docker and Kubernetes
Experience with high-volume transaction systems

Responsibilities:

Design, build, and maintain scalable backend services handling 1M+ daily transactions
Lead a small team of 3-4 engineers and conduct code reviews
Own system reliability, performance, and 99.9% uptime SLA
Collaborate with product managers and frontend engineers
Drive technical architecture decisions for new features

About the Company:
FinFlow Technologies is a Series B FinTech startup based in Bangalore building next-generation payment infrastructure for Indian SMBs. We process INR 500Cr+ monthly.
Location: Bangalore (Hybrid - 3 days/week in office)
Compensation: 25-40 LPA based on experience and fit
Culture: Fast-paced, ownership-driven, engineering-first, data-forward
Team Size: 12 engineers, growing to 25 by end of year
```

### Top 5 Shortlist

| Rank | Candidate | Match | Interest | Combined | Why |
|---|---|---:|---:|---:|---|
| 1 | Saurabh Jain | 92 | 90 | 91 | Senior backend fintech profile with Node.js, PostgreSQL, Redis, AWS, Kafka, and open availability. |
| 2 | Ishita Das | 90 | 86 | 88 | Platform backend engineer with Python, AWS, PostgreSQL, Redis, Kubernetes, and FinTech depth. |
| 3 | Priya Sharma | 86 | 85 | 86 | Strong software engineer with Node.js, AWS, PostgreSQL, and FinTech experience. |
| 4 | Kavya Reddy | 78 | 84 | 80 | FinTech ML engineer with Python and AWS, strong domain fit but less backend-platform focus. |
| 5 | Rohan Kulkarni | 88 | 58 | 76 | Excellent payment backend leader, but passive with higher compensation and longer notice period. |

### Conversation Transcript

Candidate: Saurabh Jain

```text
Recruiter: Hi Saurabh, I came across your profile and I'm impressed by your experience in Node.js and PostgreSQL. We have an exciting Senior Backend Engineer opportunity at a FinTech company that might be a great fit for you. Would you be open to learning more?

Candidate: Thanks for reaching out. This sounds very relevant, especially the FinTech scale and backend ownership. I would like to understand the architecture, team size, and compensation range.

Recruiter: The role focuses on payment infrastructure, PostgreSQL, Redis, AWS, and microservices handling high transaction volume. It includes leading 3-4 engineers and driving reliability. Would that align with what you want next?

Candidate: Yes, that aligns well with my current work and the kind of ownership I am looking for. If the compensation is close to 38 LPA and the team has strong engineering practices, I would be interested in an initial conversation.
```

Interest signals: asks about architecture, compensation range fits, open to initial conversation.

Red flags: 45-day notice period.

## Example 2: Data Scientist

### Input JD

```text
We are hiring a Data Scientist for a SaaS analytics team in Pune.
Experience Required: 4-7 years
Required Skills: Python, SQL, scikit-learn, Pandas, Statistics, experimentation
Preferred Skills: Spark, TensorFlow, Tableau, model monitoring
Responsibilities: Build predictive models, design experiments, partner with product managers, and turn customer usage data into retention insights.
Domain: SaaS
Compensation: 22-35 LPA
```

### Top 5 Shortlist

| Rank | Candidate | Match | Interest | Combined | Why |
|---|---|---:|---:|---:|---|
| 1 | Tanya Kapoor | 91 | 78 | 86 | Senior ML engineer in SaaS with Python, TensorFlow, Spark, SQL, and production ML experience. |
| 2 | Lakshmi Subramanian | 84 | 83 | 84 | NLP engineer in SaaS with Python, PyTorch, SQL, and strong applied ML background. |
| 3 | Pooja Verma | 82 | 82 | 82 | Data scientist with Python, scikit-learn, SQL, statistics, and strong experimentation work. |
| 4 | Rahul Chatterjee | 80 | 55 | 70 | Strong Python, SQL, scikit-learn, and experimentation skills; domain is e-commerce rather than SaaS. |
| 5 | Reema George | 72 | 77 | 74 | Senior analyst in SaaS with SQL, Python, statistics, and retention analytics expertise. |

### Expected Parsed JD

```json
{
  "role_title": "Data Scientist",
  "seniority": "mid",
  "required_skills": ["Python", "SQL", "scikit-learn", "Pandas", "Statistics", "experimentation"],
  "preferred_skills": ["Spark", "TensorFlow", "Tableau", "model monitoring"],
  "experience_min": 4,
  "experience_max": 7,
  "domain": "SaaS",
  "location": "Pune",
  "compensation_min_lpa": 22,
  "compensation_max_lpa": 35
}
```
