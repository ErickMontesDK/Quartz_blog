---
title: Intro to DevOps
tags: devops
date: 2025-10-04
aliases:
permalink:
enableToc: True
---

What's the point with DevOps?

> [!tldr] Definition of DevOps
> It's the set of practices that combines software development and IT operations, in order to shorten the [[software development lifecycle]] while delivering high-quality software consistently

Basically, it joins two departments, to work together. Also, it automate repetitive tasks, so every delivery is more reliable and faster to produce. 

## Principles

### Automation

Automating repetitive tasks like testing, building, and deployment to increase efficiency.
This reduces manual effort, speed up processes, and eliminate human error.

Example: Jenkins or GitHub Actions

### Continuous Integration (CI)

Frequent merging of code changes into a shared repository where automated tests are run.
It catchs errors early and ensure that the code integrates well
Example:  Automatic testing every time new code is pushed to a repository.

### Continuous Delivery (CD): 
Automating the release of software so that it can be deployed at any time with minimal manual intervention
Example: Automatically deploy changes to production once they pass all tests

### Infraestruture as Code (IaC):
Managing infrastructure (servers, networks) using code rather than manual configuration. It Makes infrastructure management repeatable, scalable, and efficient.
Example: Using Terraform to define cloud infrastructure in code and deploy it automatically


### Collaboration and Communication: 

Breaking down silos between development and operations teams to improve communication and collaboration. 
It aligns goals across teams and improve overall efficiency. 
Example: Teams use Slack, Jira, and Confluence to manage workflows and keep communication open

## Advantages

- Faster time: DevOps enables organizations to release updates and features more frequently and efficiently
- better communication and collaboration
- Reduces human error, speeds up processes, and ensures consistency
- Continuous monitoring and testing ensure that software is stable and secure before deployment

## Uses

### Small Companies and Startups
To quickly iterate on products and deliver updates faster. Startups need to develop and release features quickly to stay competitive

These companies might use basic DevOps tools like GitHub for CI/CD, Docker for containerization, and cloud platforms for hosting.

### Medium-Sized Companies
As companies grow, managing infrastructure manually becomes inefficient. They typically start using advanced tools like Terraform for infrastructure management and Jenkins for more complex CI/CD pipelines

### Large enterprises
To scale development and operational processes efficiently.
Larger companies manage more complex applications and infrastructure, often across multiple regions.
They adopt DevOps to streamline massive deployments, improve monitoring, and ensure global system reliability

### Cloud-based companies
DevOps is essential for cloud services like AWS, Google Cloud, and Azure

### Cross-Industry Adoption:
used across various industries like finance, healthcare, and retail due to its ability to reduce downtime and deliver reliable services


## DevOps Engineer
Responsible for unifying and automating processes between software development and operations teams to ensure smooth and efficient software delivery

### Responsabilites

- Infrastructure Management: Using tools like Terraform and AWS CloudFormation to manage cloud infrastructure as code.
- Automation: Writing scripts and using tools like Jenkins, GitHub Actions, and AWSCodePipeline to automate CI/CD pipelines
- Monitoring & Optimization: Ensuring that systems are running smoothly by using monitoring tools (e.g., AWS CloudWatch, Prometheus). 
- Security: Implementing security best practices, managing secrets, and ensuring secure deployments

## How Cloud changed DevOps Work

### On-demand infraestructure

Companies had to manually set up and maintain physical servers, which could take weeks or months. Now, DevOps teams can provision, configure, and scale servers and resources on demand

### Elastic scalability
Scaling applications required adding more hardware, which was costly and time-consuming. With Cloud: Applications can scale up and down automatically based on traffic and load. 
AWSAuto Scaling can automatically add or remove instances based on traffic spikes, ensuring that the application stays available without manual intervention

### Cost-efficiency
Companies had to invest heavily in infrastructure upfront, regardless of whether they used it all the time.  Pay-as-you-go models allow companies to only pay for the resources they actually use.

### Advanced DevOps Tools

Teams used fragmented tools and manual processes for CI/CD, monitoring, and infrastructure management. Now they integrate cloud-native tools like AWS CodePipeline, Azure DevOps, and Google Cloud Build streamline these processes and integrate seamlessly with cloud infrastructure.

### Global Availability
Deploying an application globally was costly and complex, involving setting up physical servers in multiple locations. Now Cloud providers like AWS, Azure, and Google Cloud offer a global infrastructure, allowing companies to deploy applications across the world with ease
