# Astronomy Shop – E-commerce Microservices on AWS EKS

## Project Overview

Astronomy Shop is a cloud-native e-commerce application built around microservices. It provides an online shopping experience for astronomy products, including telescopes, binoculars and accessories.

This repository contains the application source code, Dockerfiles and GitHub Actions workflows used to build and publish container images to Amazon Elastic Container Registry (ECR).

The wider project uses three repositories:

| Repository | Purpose |
|---|---|
| `savytech-ecomm-infra` | AWS infrastructure provisioned with Terraform |
| `savytech-ecomm-image` | Application source code and container image build pipeline |
| `savytech-app-ecomm` | Kubernetes manifests and GitOps deployment configuration |

The deployment architecture uses AWS EKS, Amazon ECR, Terraform, GitHub Actions and Argo CD.

## 1. Repository Structure

| Path | Description |
|---|---|
| `src/` | Application source code for the microservices |
| `src/frontend/` | Next.js frontend application |
| `src/image-provider/` | Product image provider service and static assets |
| `src/shared/` | Shared application code |
| `src/flagd/` | Feature flag configuration |
| `src/react-native-app/` | Mobile application source code |
| `pb/demo.proto` | Shared gRPC API definitions |
| `telemetry-schema/` | Telemetry definitions |
| `.env` | Version pins used during image builds |
| `.github/workflows/` | GitHub Actions CI workflows |

## 2. Microservices

The application is based on the OpenTelemetry Astronomy Shop demonstration architecture.

| Group | Services |
|---|---|
| Entry | frontend-proxy, frontend |
| Browsing | product-catalog, recommendation, ad, image-provider |
| Checkout | checkout, cart, shipping, quote, currency, payment, email |
| Orders | kafka, accounting, fraud-detection |
| AI assistant | chatbot, agent, mcp |
| Platform | flagd-ui, load-generator, opamp-server, opensearch, telemetry-docs |

Supporting databases and observability services are configured separately in the Kubernetes deployment repository.

## 3. Technology Stack

| Area | Technologies |
|---|---|
| Cloud platform | Amazon Web Services |
| Container orchestration | Amazon EKS, Kubernetes |
| Container registry | Amazon ECR |
| Infrastructure as Code | Terraform |
| CI/CD | GitHub Actions |
| GitOps | Argo CD |
| Frontend | Next.js, React, TypeScript |
| Containerization | Docker |
| Networking | AWS VPC, subnets, load balancing |
| Storage | Amazon EFS |
| Monitoring | Prometheus, Grafana, Jaeger |

## 4. Application Image Build Pipeline

The GitHub Actions workflow builds and pushes application images to Amazon ECR.

The general process is:

1. A code change is pushed to the application repository.
2. GitHub Actions starts the image build workflow.
3. Docker images are built for the configured services.
4. Images are pushed to the appropriate Amazon ECR repositories.
5. The resulting image tags can be referenced by the Kubernetes deployment manifests.

**Important:** The Kubernetes manifest update job is currently disabled in the workflow. Therefore, pushing application code does not automatically update the GitOps repository or trigger an Argo CD deployment.

The image publishing and Kubernetes deployment stages are currently separate.

## 5. AWS Authentication and Configuration

GitHub Actions authenticates with AWS through OpenID Connect (OIDC), avoiding the need to store long-lived AWS access keys.

The GitHub repository uses these configuration values:

| Type | Name | Purpose |
|---|---|---|
| Secret | `AWS_ROLE_ARN` | ARN of the IAM role assumed by GitHub Actions |
| Variable | `AWS_REGION` | AWS region containing the ECR repositories |

The workflow requires the `id-token: write` permission, and the IAM role must trust the GitHub repository's OIDC identity.

The IAM role must have the required permissions to authenticate with Amazon ECR and push container images.

The AWS region configured in GitHub must match the region where the ECR repositories exist.

## 6. Working With the Repository

Clone the application repository:

```bash
git clone https://github.com/savytech-org/savytech-ecomm-image.git

cd savytech-ecomm-image
```

Install frontend dependencies:

```bash
cd src/frontend
npm ci
```

Start the local frontend development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

**Note:** The frontend uses backend microservices for product data, cart operations, currency conversion and other functionality. A complete local experience requires the corresponding backend services to be available.

## 7. Building and Publishing Images

The GitHub Actions workflow is responsible for building and publishing the configured container images.

To publish updated images:

1. Make the required application changes.
2. Commit and push the changes to the repository.
3. Open the repository's GitHub Actions tab.
4. Monitor the image build workflow.
5. Confirm that the images are successfully published to Amazon ECR.

Repository:

https://github.com/savytech-org/savytech-ecomm-image

## 8. GitOps Deployment

The Kubernetes deployment configuration is maintained separately in:

https://github.com/savytech-org/savytech-app-ecomm

Argo CD is used to monitor the GitOps repository and synchronize the declared Kubernetes resources with the EKS cluster.

The deployment process is:

1. Application images are built and published to ECR.
2. The corresponding image tags are updated in the Kubernetes manifests.
3. The changes are committed and pushed to the GitOps repository.
4. Argo CD synchronizes the updated manifests.
5. Kubernetes deploys the updated application workloads.

Deployment status can be monitored through Argo CD.

## 9. Infrastructure

The AWS infrastructure is maintained in the separate Terraform repository:

https://github.com/savytech-org/savytech-ecomm-infra

The infrastructure architecture includes:

- AWS VPC and networking.
- Public and private subnets across multiple Availability Zones.
- Internet Gateway and NAT Gateway.
- Amazon EKS cluster and worker nodes.
- Network Load Balancer.
- Amazon EFS persistent storage.
- IAM roles and security groups.
- Supporting Kubernetes infrastructure components.

Infrastructure provisioning and deployment are managed separately from this application repository.

## 10. Common Build Issues

| Issue | Possible cause | Troubleshooting |
|---|---|---|
| Docker build failure | Application dependency or Dockerfile issue | Inspect the failing GitHub Actions build step |
| ECR authentication failure | Incorrect IAM role or missing permissions | Verify OIDC trust configuration and ECR permissions |
| Image push denied | Missing ECR authorization | Check the IAM role permissions and repository policies |
| ImagePullBackOff | Incorrect image name, tag or registry region | Verify the image reference and ECR availability |
| Pod not starting | Application configuration or resource issue | Inspect pod events and container logs |
| Argo CD OutOfSync | GitOps manifests differ from cluster resources | Review the application status and synchronize when appropriate |

## 11. Mobile Application

The repository also contains the React Native mobile application under:

```text
src/react-native-app/
```

It is maintained separately from the Kubernetes web application deployment.

## 12. Project Status

The project is being developed and documented in stages.

The application source code, frontend redesign, container image pipeline, AWS infrastructure and GitOps deployment configuration are maintained as separate but connected components.

The complete deployment requires the AWS infrastructure to be provisioned, application images to be published, and Kubernetes manifests to reference the correct image tags.

## License

This project is based on the OpenTelemetry Demo:

https://github.com/open-telemetry/opentelemetry-demo

Licensed under the Apache License 2.0. See the `LICENSE` file for details.